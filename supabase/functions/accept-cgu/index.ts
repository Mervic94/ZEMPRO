import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
Deno.serve(async req => {
 const headers = { ...corsHeaders, 'Content-Type': 'application/json' };
 if (req.method === 'OPTIONS') return new Response('ok', { headers });
 if (req.method !== 'POST') return new Response('{}', { status: 405, headers });
 try {
  const url = Deno.env.get('SUPABASE_URL'); const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('Service indisponible');
  const db = createClient(url, key);
  const token = req.headers.get('Authorization')?.replace(/^Bearer /, '');
  const { data, error } = await db.auth.getUser(token || '');
  if (error || !data.user) return new Response(JSON.stringify({ error: 'Connexion requise' }), { status: 401, headers });
  const body = await req.json();
  if (body.version !== '2026-12-11-v1' || body.accepted !== true) return new Response(JSON.stringify({ error: 'Acceptation explicite de la version actuelle requise' }), { status: 400, headers });
  const { error: writeError } = await db.from('cgu_acceptances').upsert({ user_id: data.user.id, version: body.version, source: 'authenticated' }, { onConflict: 'user_id,version', ignoreDuplicates: true });
  if (writeError) throw writeError;
  const { data: receipt, error: readError } = await db.from('cgu_acceptances').select('accepted_at,version').eq('user_id', data.user.id).eq('version', body.version).single();
  if (readError) throw readError;
  return new Response(JSON.stringify(receipt), { headers });
 } catch { return new Response(JSON.stringify({ error: 'Enregistrement impossible' }), { status: 500, headers }); }
});
