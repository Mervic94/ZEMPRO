import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { Buffer } from 'node:buffer'

const WEBHOOK_SECRET = Deno.env.get('FEDAPAY_WEBHOOK_SECRET')!

// Parse FedaPay signature header: "t=<ts>,s=<sig>"
function parseSigHeader(header: string) {
  const parts = header.split(',').map((p) => p.trim())
  const out: Record<string, string> = {}
  for (const p of parts) {
    const [k, v] = p.split('=')
    if (k && v) out[k] = v
  }
  return { t: out.t, s: out.s }
}

function verifySignature(rawBody: string, sigHeader: string | null): boolean {
  if (!sigHeader || !WEBHOOK_SECRET) return false
  const { t, s } = parseSigHeader(sigHeader)
  if (!t || !s) return false
  const payload = `${t}.${rawBody}`
  const expected = createHmac('sha256', WEBHOOK_SECRET).update(payload).digest('hex')
  try {
    return timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(s, 'hex'))
  } catch {
    return false
  }
}

// Polyfill Buffer for Deno
import { Buffer } from 'node:buffer'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  const rawBody = await req.text()
  const sig = req.headers.get('x-fedapay-signature') || req.headers.get('X-FEDAPAY-SIGNATURE')

  if (!verifySignature(rawBody, sig)) {
    console.warn('Invalid FedaPay signature')
    return new Response(JSON.stringify({ error: 'Invalid signature' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  let event: any
  try {
    event = JSON.parse(rawBody)
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const eventId = String(event.id ?? event.entity?.id ?? '')
  const eventType: string = event.name || event.event || 'unknown'

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  )

  // Idempotency
  const { error: dupErr } = await supabase
    .from('webhook_events')
    .insert({ provider: 'fedapay', event_id: eventId, event_type: eventType, payload: event })

  if (dupErr) {
    if ((dupErr as any).code === '23505') {
      console.log('Duplicate webhook ignored:', eventId)
      return new Response(JSON.stringify({ ok: true, duplicate: true }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }
    console.error('webhook_events insert error', dupErr)
  }

  // Extract transaction
  const tx = event.entity || event.data || {}
  const txId = String(tx.id ?? '')
  const status: string = tx.status || ''

  let paymentStatus = 'pending'
  let orderStatus = 'pending'
  if (eventType.includes('approved') || status === 'approved') {
    paymentStatus = 'paid'
    orderStatus = 'confirmed'
  } else if (eventType.includes('declined') || status === 'declined' || status === 'failed') {
    paymentStatus = 'failed'
    orderStatus = 'cancelled'
  } else if (eventType.includes('canceled') || status === 'canceled') {
    paymentStatus = 'cancelled'
    orderStatus = 'cancelled'
  }

  if (txId) {
    const { error: updErr } = await supabase
      .from('orders')
      .update({ payment_status: paymentStatus, order_status: orderStatus })
      .eq('fedapay_transaction_id', txId)
    if (updErr) console.error('order update error', updErr)
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
