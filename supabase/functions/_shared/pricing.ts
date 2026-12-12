// Confidential business logic. Never import this module from application code.
export type VehicleId = 'moto' | 'tricycle' | 'voiture' | 'climatisee' | 'minibus';
// Per-vehicle average of the maintained grid and the V1 document grid (owner decision).
const GRID = {
 moto: { base: 200, km: 59, min: 11.5, wait: 20, free: 3 }, tricycle: { base: 325, km: 59, min: 11.5, wait: 15, free: 3 },
 voiture: { base: 500, km: 74, min: 14, wait: 25, free: 3 }, climatisee: { base: 625, km: 84, min: 16.5, wait: 50, free: 3 }, minibus: { base: 900, km: 59, min: 11.5, wait: 40, free: 5 },
};
const round = (value: number) => Math.ceil(value / 50) * 50;
export function fuelFactor(index: number) { return 0.7 + 0.3 * index; }
export function brentIndex(mean7: number, mean2: number) { return Math.max(0.85, Math.min(1.35, (0.7 * mean7 + 0.3 * mean2) / 75)); }
export function computeFare(vehicle: VehicleId, km: number, minutes: number, fuelIndex = 1, night = false, waitingMinutes = 0): number {
 if (![km, minutes, fuelIndex, waitingMinutes].every(Number.isFinite) || km < 0 || minutes < 0 || fuelIndex <= 0 || waitingMinutes < 0) throw new Error('Invalid fare input');
 const v = GRID[vehicle];
 if (!v) throw new Error('Unknown vehicle');
 return round((v.base + v.km * km + v.min * minutes) * fuelFactor(fuelIndex) * (night ? 1.15 : 1) + v.wait * Math.max(0, waitingMinutes - v.free));
}
export function isNight(date: Date) { return Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Porto-Novo', hour: '2-digit', hourCycle: 'h23' }).format(date)) >= 22; }
export type Goods = { sac: number; carton: number; bassine: number; panier: number };
export function computeGoods(goods: Goods) {
 const rates = { sac: 150, carton: 100, bassine: 150, panier: 100 };
 if (!Object.values(goods).every(v => Number.isInteger(v) && v >= 0 && v <= 100) || Object.values(goods).reduce((s,v) => s+v,0) === 0) throw new Error('Invalid quantities');
 return round(200 + (Object.keys(rates) as (keyof Goods)[]).reduce((sum,key) => sum + rates[key] * goods[key], 0));
}
export type SchoolPlan = 'classique1730' | 'classique19' | 'midi1730' | 'midi19';
export function computeSchool(plan: SchoolPlan, capacity: 12 | 15) {
 const rates = { classique1730: { 12: 6500, 15: 5200 }, classique19: { 12: 7000, 15: 5600 }, midi1730: { 12: 13000, 15: 10400 }, midi19: { 12: 13500, 15: 10800 } };
 if (!rates[plan] || (capacity !== 12 && capacity !== 15)) throw new Error('Invalid school plan');
 return rates[plan][capacity];
}
export async function resolveFuel(loadBrent: () => Promise<number | null>, pumpPrice: number, timeoutMs = 450): Promise<{ index: number; source: 'brent' | 'benin' }> {
 let timer: ReturnType<typeof setTimeout> | undefined;
 try {
  const index = await Promise.race([loadBrent().catch(() => null), new Promise<null>(resolve => { timer = setTimeout(() => resolve(null), timeoutMs); })]);
  if (index !== null && Number.isFinite(index) && index > 0) return { index: Math.max(0.85, Math.min(1.35,index)), source: 'brent' };
  return { index: pumpPrice / 690, source: 'benin' };
 } finally { if (timer) clearTimeout(timer); }
}
