import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'

const FEDAPAY_SECRET = Deno.env.get('FEDAPAY_SECRET_KEY')!
// Sandbox by default. If secret starts with sk_live_, use live.
const FEDAPAY_BASE = FEDAPAY_SECRET.startsWith('sk_live_')
  ? 'https://api.fedapay.com/v1'
  : 'https://sandbox-api.fedapay.com/v1'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const body = await req.json()
    const {
      orderData, // form fields from OrderForm
      amount,
      currency = 'XOF',
      returnUrl,
    } = body

    if (!amount || !orderData?.email || !orderData?.fullName) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceKey)

    // Resolve user (optional)
    let userId: string | null = null
    const authHeader = req.headers.get('Authorization')
    if (authHeader?.startsWith('Bearer ')) {
      const anon = createClient(supabaseUrl, Deno.env.get('SUPABASE_ANON_KEY')!, {
        global: { headers: { Authorization: authHeader } },
      })
      const { data } = await anon.auth.getClaims(authHeader.replace('Bearer ', ''))
      if (data?.claims?.sub) userId = data.claims.sub as string
    }

    // 1. Create the order record (pending)
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        service_name: orderData.serviceName,
        service_price: orderData.servicePrice ?? 0,
        delivery_fee: orderData.deliveryFee ?? 0,
        total_amount: amount,
        currency,
        pickup_address: orderData.pickupAddress,
        pickup_date: orderData.pickupDate || null,
        pickup_time: orderData.pickupTime,
        delivery_address: orderData.deliveryAddress,
        delivery_type: orderData.deliveryType,
        package_weight: orderData.packageWeight,
        instructions: orderData.instructions,
        full_name: orderData.fullName,
        phone: orderData.phone,
        email: orderData.email,
        payment_method: orderData.paymentMethod || 'mobile',
        payment_status: 'pending',
        order_status: 'pending',
      })
      .select()
      .single()

    if (orderErr) throw orderErr

    // 2. Create FedaPay transaction
    const [firstname, ...rest] = (orderData.fullName as string).trim().split(' ')
    const lastname = rest.join(' ') || firstname

    const fedaResp = await fetch(`${FEDAPAY_BASE}/transactions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${FEDAPAY_SECRET}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        description: `Commande Zempro - ${orderData.serviceName}`,
        amount: Math.round(amount),
        currency: { iso: currency },
        callback_url: `${returnUrl}?order_id=${order.id}`,
        customer: {
          firstname,
          lastname,
          email: orderData.email,
          phone_number: { number: orderData.phone, country: 'BJ' },
        },
        custom_metadata: { order_id: order.id },
      }),
    })

    const fedaJson = await fedaResp.json()
    if (!fedaResp.ok) {
      console.error('FedaPay error', fedaJson)
      await supabase.from('orders').update({ payment_status: 'failed' }).eq('id', order.id)
      return new Response(JSON.stringify({ error: 'FedaPay transaction failed', details: fedaJson }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const tx = fedaJson['v1/transaction']
    const txId = tx?.id
    const txRef = tx?.reference

    // 3. Generate payment token (hosted page URL)
    const tokenResp = await fetch(`${FEDAPAY_BASE}/transactions/${txId}/token`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${FEDAPAY_SECRET}`,
        'Content-Type': 'application/json',
      },
    })
    const tokenJson = await tokenResp.json()
    if (!tokenResp.ok) {
      console.error('FedaPay token error', tokenJson)
      return new Response(JSON.stringify({ error: 'FedaPay token error', details: tokenJson }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    await supabase
      .from('orders')
      .update({
        fedapay_transaction_id: String(txId),
        fedapay_reference: txRef,
      })
      .eq('id', order.id)

    return new Response(
      JSON.stringify({
        orderId: order.id,
        transactionId: txId,
        paymentUrl: tokenJson.url,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (e) {
    console.error('Error in fedapay-create-transaction:', e)
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
