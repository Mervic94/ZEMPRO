import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bike, Bus, Car, Clock, Package, Route, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PlaceSearch from '@/components/maps/PlaceSearch';
import RouteMap from '@/components/maps/RouteMap';
import { geocodePlace } from '@/lib/geo/places';
import { VEHICLES, SCHOOL_PLANS, MARKETS, requestQuote, type VehicleId, type ServiceKind, type SchoolPlan, type Goods, type FareQuote } from '@/lib/pricing';
import type { Place } from '@/data/geo/landmarks';
type LL = [number,number];
const icons: Record<VehicleId, typeof Car> = { moto:Bike,tricycle:Truck,voiture:Car,climatisee:Car,minibus:Bus };
const marketPoints: Record<string,LL> = { Dantokpa:[6.37,2.433],Ganhi:[6.3555,2.4312],'Védoko':[6.3836,2.3877],Godomey:[6.399,2.343],Calavi:[6.441,2.351] };
export default function FareCalculator() {
 const [kind,setKind] = useState<ServiceKind>('personnes');
 const [pickup,setPickup] = useState<LL|null>(null); const [dropoff,setDropoff] = useState<LL|null>(null);
 const [pickupName,setPickupName] = useState(''); const [dropoffName,setDropoffName] = useState('');
 const [vehicle,setVehicle] = useState<VehicleId>('moto'); const [goods,setGoods] = useState<Goods>({sac:1,carton:0,bassine:0,panier:0});
 const [plan,setPlan] = useState<SchoolPlan>('classique1730'); const [capacity,setCapacity] = useState<12|15>(12);
 const [quote,setQuote] = useState<FareQuote|null>(null); const [loading,setLoading] = useState(false); const [locating,setLocating] = useState(false); const [error,setError] = useState('');
 const generation = useRef(0); const selecting = useRef({pickup:0,dropoff:0});
 const invalidate = () => { generation.current += 1; setQuote(null); setError(''); setLoading(false); };
 const choose = (which:'pickup'|'dropoff') => async (place:Place) => {
  invalidate(); const selection = ++selecting.current[which];
  (which === 'pickup' ? setPickup : setDropoff)(null);
  (which === 'pickup' ? setPickupName : setDropoffName)(`${place.name} (${place.detail})`);
  const ll = await geocodePlace(place).catch(() => null);
  if (selection !== selecting.current[which]) return;
  if (!ll) { setError('Lieu introuvable. Choisissez un autre lieu ou placez le point sur la carte.'); return; }
  (which === 'pickup' ? setPickup : setDropoff)(ll);
 };
 const onPick = (which:'pickup'|'dropoff', ll:LL) => { if (kind === 'marchandises') return; invalidate(); selecting.current[which] += 1; (which === 'pickup' ? setPickup : setDropoff)(ll); (which === 'pickup' ? setPickupName : setDropoffName)('Point choisi sur la carte'); };
 const locate = () => {
  if (!navigator.geolocation) {setError('Localisation indisponible.');return;}
  setLocating(true); navigator.geolocation.getCurrentPosition(pos => {onPick('pickup',[pos.coords.latitude,pos.coords.longitude]);setPickupName('Ma position actuelle');setLocating(false);},() => {setError('Autorisez la localisation ou choisissez un lieu.');setLocating(false);},{timeout:10000});
 };
 const calculate = async (selectedVehicle = vehicle) => {
  if (!pickup || !dropoff) return;
  const current = ++generation.current; setLoading(true);setQuote(null);setError('');
  try {const result = await requestQuote({kind,pickup,dropoff,pickupName,dropoffName,vehicle:selectedVehicle,goods,plan,capacity}); if (current === generation.current) setQuote(result);}
  catch (err) {if(current === generation.current)setError(err instanceof Error ? err.message : 'Devis indisponible.');}
  finally {if(current === generation.current)setLoading(false);}
 };
 const market = (which:'pickup'|'dropoff', name:string) => {invalidate();(which === 'pickup' ? setPickupName : setDropoffName)(name);(which === 'pickup' ? setPickup : setDropoff)(marketPoints[name] || null);};
 const switchKind = (value:string) => {invalidate();setKind(value as ServiceKind);setPickup(null);setDropoff(null);setPickupName('');setDropoffName('');};
 return <div className="space-y-6 text-foreground"><h2 className="text-2xl font-bold flex items-center gap-2"><Route className="h-6 w-6 text-primary" />Votre trajet Zempro</h2><Tabs value={kind} onValueChange={switchKind}><TabsList className="grid w-full max-w-lg grid-cols-3"><TabsTrigger value="personnes" className="px-2">Personnes</TabsTrigger><TabsTrigger value="marchandises" className="px-2">Marchandises</TabsTrigger><TabsTrigger value="scolaire" className="px-2">Scolaire</TabsTrigger></TabsList></Tabs><div className="grid gap-6 lg:grid-cols-5"><div className="lg:col-span-2 space-y-4">
 {kind === 'marchandises' ? <>{(['pickup','dropoff'] as const).map(which => <div key={which}><Label>{which === 'pickup' ? 'Marché de départ' : 'Marché d’arrivée'}</Label><Select value={which === 'pickup' ? pickupName : dropoffName} onValueChange={name => market(which,name)}><SelectTrigger><SelectValue placeholder="Choisir un marché" /></SelectTrigger><SelectContent>{MARKETS.map(name => <SelectItem key={name} value={name}>{name}</SelectItem>)}</SelectContent></Select></div>)}<div className="grid grid-cols-2 gap-3">{(Object.keys(goods) as (keyof Goods)[]).map(unit => <div key={unit}><Label htmlFor={`quantity-${unit}`} className="capitalize">{unit}s</Label><Input id={`quantity-${unit}`} type="number" min={0} max={100} value={goods[unit]} onChange={e => {invalidate();setGoods(g => ({...g,[unit]:Math.min(100,Math.max(0,Math.floor(Number(e.target.value)||0)))}));}} /></div>)}</div></> : <><PlaceSearch label={kind === 'scolaire' ? 'Domicile' : 'Départ'} value={pickupName} onSelect={choose('pickup')} onLocate={locate} onEdit={() => {invalidate();setPickup(null);setPickupName('');}} /><PlaceSearch label={kind === 'scolaire' ? 'Établissement scolaire' : 'Destination'} value={dropoffName} onSelect={choose('dropoff')} onEdit={() => {invalidate();setDropoff(null);setDropoffName('');}} /></>}
 {locating && <p role="status" className="text-sm text-muted-foreground">Recherche de votre position…</p>}
 {kind === 'personnes' && <div><Label>Véhicule</Label><Select value={vehicle} onValueChange={value => {invalidate();setVehicle(value as VehicleId);}}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{VEHICLES.map(v => <SelectItem key={v.id} value={v.id}>{v.label}</SelectItem>)}</SelectContent></Select></div>}
 {kind === 'scolaire' && <><div><Label>Formule</Label><Select value={plan} onValueChange={v => {invalidate();setPlan(v as SchoolPlan);}}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{SCHOOL_PLANS.map(p => <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>)}</SelectContent></Select></div><div><Label>Capacité du pool</Label><Select value={String(capacity)} onValueChange={v => {invalidate();setCapacity(v === '15' ? 15 : 12);}}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="12">12 places</SelectItem><SelectItem value="15">15 places</SelectItem></SelectContent></Select></div></>}
 <Button className="w-full" disabled={!pickup || !dropoff || loading || (kind === 'marchandises' && (pickupName === dropoffName || Object.values(goods).every(v => v === 0)))} onClick={() => calculate()}><Route className="h-4 w-4" />{loading ? 'Recherche du devis…' : 'Obtenir le prix'}</Button>
 {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
 {quote && <div className="space-y-4 border-t border-border pt-4" aria-live="polite"><div className="flex flex-wrap gap-4 text-sm"><span className="flex gap-1 items-center"><Route className="h-4 w-4 text-primary" />{quote.km.toFixed(1)} km prévus</span><span className="flex gap-1 items-center"><Clock className="h-4 w-4 text-primary" />{Math.max(1,Math.round(quote.minutes))} min prévus</span></div>{quote.approximate && <p className="text-sm text-muted-foreground">Itinéraire estimé ; aucune distance réelle mesurée.</p>}{quote.fuelEstimated && <p className="text-sm text-muted-foreground">Estimation provisoire : référence carburant actuelle non confirmée.</p>}
 {quote.offers && <div role="radiogroup" aria-label="Type de véhicule" className="space-y-2">{VEHICLES.map(v => {const offer = quote.offers?.find(o => o.id === v.id);const Icon = icons[v.id];return <Button key={v.id} role="radio" aria-checked={vehicle === v.id} variant="outline" className={`w-full h-auto min-h-12 justify-between gap-2 whitespace-normal px-3 py-3 ${vehicle === v.id ? 'border-primary bg-primary/10' : ''}`} onClick={() => {setVehicle(v.id);void calculate(v.id);}}><span className="flex items-center gap-2 text-left"><Icon className="h-4 w-4" />{v.label}</span><span className="shrink-0 font-bold">{offer?.amount.toLocaleString('fr-FR')} F</span></Button>;})}</div>}
 {!quote.offers && <p className="text-2xl font-bold text-primary">{quote.amount.toLocaleString('fr-FR')} FCFA{kind === 'scolaire' && <span className="text-sm font-normal text-muted-foreground"> / enfant / mois</span>}</p>}
 <Button asChild className="w-full whitespace-normal min-h-12 h-auto py-3"><Link to={`/reserver/${quote.id}`}><Package className="h-4 w-4" />{kind === 'scolaire' ? 'Demander une place' : 'Réserver'} · {quote.amount.toLocaleString('fr-FR')} FCFA</Link></Button>{kind === 'scolaire' && <p className="text-sm text-muted-foreground">Sous réserve de validation de la ligne et des places disponibles.</p>}</div>}
 </div><div className="lg:col-span-3 h-[360px] sm:h-[420px]"><RouteMap pickup={pickup} dropoff={dropoff} path={quote?.path ?? []} onPick={onPick} /></div></div></div>;
}
