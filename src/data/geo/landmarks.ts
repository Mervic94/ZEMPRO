// Repères populaires du Grand Cotonou (coordonnées approximatives).
export interface Place { name: string; detail: string; lat?: number; lng?: number; }

export const COTONOU_CENTER: [number, number] = [6.3654, 2.4183];

export const LANDMARKS: Place[] = [
  { name: "Carrefour Étoile Rouge", detail: "Cotonou", lat: 6.3727, lng: 2.4093 },
  { name: "Marché Dantokpa", detail: "Cotonou", lat: 6.3700, lng: 2.4330 },
  { name: "Carrefour Vêdoko", detail: "Cotonou", lat: 6.3836, lng: 2.3877 },
  { name: "Ganhi", detail: "Cotonou", lat: 6.3555, lng: 2.4312 },
  { name: "Haie Vive", detail: "Cotonou", lat: 6.3550, lng: 2.3970 },
  { name: "Stade Général Mathieu Kérékou", detail: "Cotonou", lat: 6.3888, lng: 2.3920 },
  { name: "Aéroport Cardinal Bernardin Gantin", detail: "Cotonou", lat: 6.3573, lng: 2.3844 },
  { name: "Port Autonome de Cotonou", detail: "Cotonou", lat: 6.3460, lng: 2.4330 },
  { name: "Carrefour Saint-Michel", detail: "Cotonou", lat: 6.3705, lng: 2.4220 },
  { name: "Akpakpa – Carrefour PK3", detail: "Cotonou", lat: 6.3660, lng: 2.4620 },
  { name: "Fidjrossè Plage", detail: "Cotonou", lat: 6.3480, lng: 2.3560 },
  { name: "Cadjèhoun", detail: "Cotonou", lat: 6.3620, lng: 2.3960 },
  { name: "Carrefour Godomey", detail: "Abomey-Calavi", lat: 6.3990, lng: 2.3430 },
  { name: "Université d'Abomey-Calavi", detail: "Abomey-Calavi", lat: 6.4180, lng: 2.3420 },
  { name: "Calavi Arconville", detail: "Abomey-Calavi", lat: 6.4410, lng: 2.3510 },
  { name: "Sèmè-Kpodji – Ekpè", detail: "Sèmè-Kpodji", lat: 6.3800, lng: 2.5300 },
  { name: "Porto-Novo Centre", detail: "Porto-Novo", lat: 6.4969, lng: 2.6289 },
];
