export type VehicleId = "moto" | "keke" | "eco" | "confort" | "colis";

export interface Vehicle { id: VehicleId; label: string; base: number; perKm: number; min: number; speedFactor: number; }

// Grille tarifaire en FCFA (à valider par Zempro).
export const VEHICLES: Vehicle[] = [
  { id: "moto", label: "Zémidjan Moto", base: 200, perKm: 100, min: 300, speedFactor: 0.85 },
  { id: "keke", label: "Kéké Tricycle", base: 300, perKm: 150, min: 500, speedFactor: 1.1 },
  { id: "eco", label: "Voiture Éco", base: 500, perKm: 250, min: 1000, speedFactor: 1 },
  { id: "confort", label: "Voiture Confort", base: 800, perKm: 350, min: 1500, speedFactor: 1 },
  { id: "colis", label: "Livraison Colis", base: 500, perKm: 200, min: 800, speedFactor: 0.9 },
];

/** Prix = max(min, base + km × tarif/km), arrondi aux 50 FCFA supérieurs. */
export function computeFare(v: Vehicle, km: number): number {
  const raw = Math.max(v.min, v.base + km * v.perKm);
  return Math.ceil(raw / 50) * 50;
}
