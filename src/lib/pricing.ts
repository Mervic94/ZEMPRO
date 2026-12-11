import { supabase } from '@/integrations/supabase/client';
// Public catalogue only: no prices, formulas or coefficients in the browser.
export const VEHICLES = [
 { id: 'moto', label: 'Zem Moto' }, { id: 'tricycle', label: 'Zem Tricycle' }, { id: 'voiture', label: 'Zem Voiture' }, { id: 'climatisee', label: 'Zem Voiture Climatisée' }, { id: 'minibus', label: 'Zem Minibus' },
] as const;
export type VehicleId = typeof VEHICLES[number]['id'];
export type ServiceKind = 'personnes' | 'marchandises' | 'scolaire';
export type SchoolPlan = 'classique1730' | 'classique19' | 'midi1730' | 'midi19';
export type Goods = { sac: number; carton: number; bassine: number; panier: number };
export const SCHOOL_PLANS: { id: SchoolPlan; label: string }[] = [{ id: 'classique1730', label: 'Classique · 17h30' }, { id: 'classique19', label: 'Classique · 19h' }, { id: 'midi1730', label: 'Midi · 17h30' }, { id: 'midi19', label: 'Midi + 19h' }];
export const MARKETS = ['Dantokpa', 'Ganhi', 'Védoko', 'Godomey', 'Calavi'] as const;
export interface QuoteRequest { kind: ServiceKind; pickup: [number,number]; dropoff: [number,number]; pickupName: string; dropoffName: string; vehicle: VehicleId; goods: Goods; plan: SchoolPlan; capacity: 12 | 15; }
export interface FareQuote { id: string; kind: ServiceKind; label: string; amount: number; currency: 'XOF'; km: number; minutes: number; path: [number,number][]; approximate: boolean; fuelEstimated: boolean; expiresAt: string; pickupName: string; dropoffName: string; offers?: { id: VehicleId; amount: number }[]; }
export async function requestQuote(request: QuoteRequest | { id: string }): Promise<FareQuote> {
 const { data, error } = await supabase.functions.invoke('fare-quote', { body: request });
 if (error || !data?.id || !Number.isFinite(data.amount)) throw new Error(data?.error || 'Le devis est indisponible. Réessayez.');
 return data as FareQuote;
}
