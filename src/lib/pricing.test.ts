import { describe, it, expect } from "vitest";
import { computeFare, VEHICLES } from "./pricing";
import { searchPlaces } from "./geo/places";

const v = (id: string) => VEHICLES.find((x) => x.id === id)!;

describe("tarification", () => {
  it("applique le minimum sur les courtes distances", () => {
    expect(computeFare(v("moto"), 0.5)).toBe(300);
  });
  it("calcule base + km × tarif, arrondi aux 50 FCFA", () => {
    expect(computeFare(v("moto"), 5)).toBe(700);
    expect(computeFare(v("eco"), 7.3)).toBe(2350);
  });
});

describe("recherche de lieux", () => {
  it("trouve les quartiers de Cotonou sans accents", () => {
    expect(searchPlaces("dandji").some((p) => p.detail.includes("Cotonou"))).toBe(true);
    expect(searchPlaces("vedoko")[0].name).toBe("Carrefour Vêdoko");
  });
});
