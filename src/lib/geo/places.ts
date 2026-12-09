import { BENIN_LOCALITES } from "@/data/geo/beninLocalites";
import { LANDMARKS, type Place } from "@/data/geo/landmarks";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

let index: Place[] | null = null;
function buildIndex(): Place[] {
  if (index) return index;
  const out: Place[] = [...LANDMARKS];
  for (const [commune, { a }] of Object.entries(BENIN_LOCALITES)) {
    out.push({ name: commune, detail: "Commune" });
    for (const [arr, quartiers] of Object.entries(a)) {
      for (const q of quartiers) out.push({ name: q, detail: `${arr}, ${commune}` });
    }
  }
  index = out;
  return out;
}

/** Recherche instantanée parmi repères + quartiers du Bénin (repères d'abord). */
export function searchPlaces(query: string, limit = 8): Place[] {
  const q = norm(query.trim());
  if (q.length < 2) return [];
  const landmarks = LANDMARKS.filter((p) => norm(p.name).includes(q));
  const starts: Place[] = [], contains: Place[] = [];
  for (const p of buildIndex().slice(LANDMARKS.length)) {
    const n = norm(p.name);
    if (n.startsWith(q)) starts.push(p);
    else if (n.includes(q) || norm(p.detail).includes(q)) contains.push(p);
    if (starts.length >= limit) break;
  }
  return [...landmarks, ...starts, ...contains].slice(0, limit);
}

/** Géocode un lieu sans coordonnées via OpenStreetMap (Nominatim). */
export async function geocodePlace(p: Place): Promise<[number, number] | null> {
  if (p.lat != null && p.lng != null) return [p.lat, p.lng];
  const tries = [`${p.name}, ${p.detail}, Bénin`, `${p.name}, Bénin`, `${p.detail.split(", ").pop()}, Bénin`];
  for (const t of tries) {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=bj&q=${encodeURIComponent(t)}`);
    const j = await r.json();
    if (j?.[0]) return [parseFloat(j[0].lat), parseFloat(j[0].lon)];
  }
  return null;
}

export function haversineKm(a: [number, number], b: [number, number]): number {
  const R = 6371, rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]), dLng = rad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export interface RouteResult { km: number; minutes: number; path: [number, number][]; }

/** Itinéraire routier réel (OSRM) ; repli sur la distance à vol d'oiseau × 1,3. */
export async function getRoute(a: [number, number], b: [number, number]): Promise<RouteResult> {
  try {
    const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`);
    const j = await r.json();
    const route = j?.routes?.[0];
    if (route) {
      return {
        km: route.distance / 1000,
        minutes: route.duration / 60,
        path: route.geometry.coordinates.map(([lng, lat]: [number, number]) => [lat, lng]),
      };
    }
  } catch { /* repli */ }
  const km = haversineKm(a, b) * 1.3;
  return { km, minutes: (km / 25) * 60, path: [a, b] };
}
