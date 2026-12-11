import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
export const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
export const preflight = () => new Response('ok', { headers: corsHeaders });
export function serviceClient() { const url = Deno.env.get('SUPABASE_URL'); const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'); if (!url || !key) throw new Error('Service unavailable'); return createClient(url,key); }
export async function authenticated(req: Request) { const db = serviceClient(); const token = req.headers.get('Authorization')?.replace(/^Bearer /, ''); const { data,error } = await db.auth.getUser(token || ''); if (error || !data.user) throw new Error('Connexion requise'); return { db, user: data.user }; }
