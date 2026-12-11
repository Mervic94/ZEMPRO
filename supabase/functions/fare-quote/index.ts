import { z } from 'npm:zod@3';
import { computeFare, computeGoods, computeSchool, isNight, resolveFuel, type VehicleId } from '../_shared/pricing.ts';
import { json, preflight, serviceClient } from '../_shared/http.ts';
const coordinate = z.tuple([z.number().min(6).max(13), z.number().min(0.7).max(4)]);
const schema = z.object({
 kind: z.enum(['personnes','marchandises','scolaire']), pickup: coordinate, dropoff: coordinate,
 pickupName: z.string().trim().min(1).max(200), dropoffName: z.string().trim().min(1).max(200),
 vehicle: z.enum(['moto','tricycle','voiture','climatisee','minibus']),
 goods: z.object({ sac: z.number().int().min(0).max(100), carton: z.number().int().min(0).max(100), bassine: z.number().int().min(0).max(100), panier: z.number().int().min(0).max(100) }),
 plan: z.enum(['classique1730','classique19','midi1730','midi19']), capacity: z.union([z.literal(12),z.literal(15)])
});
const vehicles = [{ id: 'moto', label: 'Zem Moto' }, { id: 'tricycle', label: 'Zem Tricycle' }, { id: 'voiture', label: 'Zem Voiture' }, { id: 'climatisee', label: 'Zem Voiture Climatisée' }, { id: 'minibus', label: 'Zem Minibus' }] as const;
const markets: Record<string,[number,number]> = { Dantokpa:[6.37,2.433], Ganhi:[6.3555,2.4312], 'Védoko':[6.3836,2.3877], Godomey:[6.399,2.343], Calavi:[6.441,2.351] };
async function routing(a: [number,number], b: [number,number]) {
 const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`, { signal: AbortSignal.timeout(6000) });
 const data = await response.json(); const route = data.routes?.[0];
 if (!response.ok || !route || !Number.isFinite(route.distance) || !Number.isFinite(route.duration) || route.distance <= 0 || route.distance > 250000) throw new Error('Itinéraire routier indisponible ou hors zone. Réessayez.');
 return { km: route.distance/1000, minutes: route.duration/60, path: route.geometry.coordinates.map(([lng,lat]: [number,number]) => [lat,lng]), approximate: false };
}
Deno.serve(async req => {
 if (req.method === 'OPTIONS') return preflight();
 if (req.method !== 'POST') return json({ error:'Méthode non autorisée' },405);
 try {
  const db = serviceClient(); const body = await req.json();
  if (body.id) {
   if (!z.string().uuid().safeParse(body.id).success) return json({error:'Devis invalide'},400);
   const { data } = await db.from('fare_quotes').select('result,expires_at').eq('id',body.id).single();
   if (!data || Date.parse(data.expires_at) <= Date.now()) return json({error:'Devis expiré. Demandez un nouveau devis.'},410);
   return json(data.result);
  }
  const parsed = schema.safeParse(body); if (!parsed.success) return json({error:'Trajet ou options invalides'},400);
  const input = parsed.data;
  if (input.kind === 'marchandises') {
   if (!markets[input.pickupName] || !markets[input.dropoffName] || input.pickupName === input.dropoffName) return json({error:'Choisissez deux marchés distincts'},400);
   input.pickup = markets[input.pickupName]; input.dropoff = markets[input.dropoffName];
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${ip}:${new Date().toISOString().slice(0,10)}`));
  const rateKey = Array.from(new Uint8Array(bytes),v => v.toString(16).padStart(2,'0')).join('');
  const { count } = await db.from('fare_quotes').select('id',{ count:'exact',head:true }).eq('rate_key',rateKey).gte('created_at',new Date(Date.now()-60000).toISOString());
  if ((count || 0) >= 30) return json({error:'Trop de demandes. Réessayez dans une minute.'},429);
  const route = await routing(input.pickup,input.dropoff);
  // Only server-maintained references are used. No client-supplied fuel data.
  let pumpPrice = 690; let fuelEstimated = true;
  const fuel = await resolveFuel(async () => {
    const { data } = await db.from('fuel_references').select('id,value,observed_at').in('id',['brent','benin']);
    const pump = data?.find(row => row.id === 'benin');
    if (pump && Date.parse(pump.observed_at) > Date.now()-31*86400000) { pumpPrice = Number(pump.value); fuelEstimated = false; }
    const brent = data?.find(row => row.id === 'brent');
    return brent && Date.parse(brent.observed_at) > Date.now()-86400000 ? Number(brent.value) : null;
  },690);
  if (fuel.source === 'benin') fuel.index = pumpPrice/690;
  else fuelEstimated = false;
  const offers = vehicles.map(v => ({ id:v.id,amount:computeFare(v.id,route.km,route.minutes,fuel.index,isNight(new Date())) }));
  const schoolLabels = { classique1730:'Classique · 17h30',classique19:'Classique · 19h',midi1730:'Midi · 17h30',midi19:'Midi + 19h' };
  const amount = input.kind === 'personnes' ? computeFare(input.vehicle as VehicleId,route.km,route.minutes,fuel.index,isNight(new Date())) : input.kind === 'marchandises' ? computeGoods(input.goods) : computeSchool(input.plan,input.capacity);
  const id = crypto.randomUUID(); const expiresAt = new Date(Date.now()+15*60000).toISOString();
  const result = { id,kind:input.kind,label:input.kind === 'personnes' ? vehicles.find(v => v.id === input.vehicle)?.label : input.kind === 'marchandises' ? 'Marchandises · Bonnes dames' : `Scolaire · ${schoolLabels[input.plan]} · ${input.capacity} places`,amount,currency:'XOF',...route,fuelEstimated:input.kind === 'personnes' && fuelEstimated,expiresAt,pickupName:input.pickupName,dropoffName:input.dropoffName,...(input.kind === 'personnes' ? {offers} : {}) };
  const {error} = await db.from('fare_quotes').insert({id,request:input,result,rate_key:rateKey,expires_at:expiresAt});
  if (error) throw error;
  return json(result);
 } catch (error) { return json({error:error instanceof Error && error.message.startsWith('Itinéraire') ? error.message : 'Devis indisponible. Réessayez.'},400); }
});
