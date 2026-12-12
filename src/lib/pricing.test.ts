import { describe, it, expect, vi } from 'vitest';
import { computeFare, computeGoods, computeSchool, brentIndex, isNight, resolveFuel } from '../../supabase/functions/_shared/pricing';
import { searchPlaces } from './geo/places';
import { canAcceptTerms, CGU_VERSION } from './legal/terms';
describe('CGU', () => {
 it('refuse une case non cochée', () => expect(canAcceptTerms(false,CGU_VERSION)).toBe(false));
 it('refuse une ancienne version', () => expect(canAcceptTerms(true,'old')).toBe(false));
 it('accepte uniquement l’accord explicite actuel', () => expect(canAcceptTerms(true,'2026-12-11-v1')).toBe(true));
});
describe('grille maintenue confidentielle', () => {
 it('applique la grille moyenne 200 + 59/km + 11,5/min en moto', () => expect(computeFare('moto',5,10)).toBe(650));
 it('applique les cinq bases sans trajet', () => expect(['moto','tricycle','voiture','climatisee','minibus'].map(v => computeFare(v as Parameters<typeof computeFare>[0],0,0))).toEqual([200,350,500,650,900]));
 it('accorde trois minutes d’attente gratuite à la moto', () => {expect(computeFare('moto',0,0,1,false,3)).toBe(200);expect(computeFare('moto',0,0,1,false,4)).toBe(250);});
 it('accorde cinq minutes au minibus', () => {expect(computeFare('minibus',0,0,1,false,5)).toBe(900);expect(computeFare('minibus',0,0,1,false,6)).toBe(950);});
 it('applique la majoration nocturne de 15 %', () => expect(computeFare('moto',5,10,1,true)).toBe(750));
 it('détermine 22h au Bénin et non dans le navigateur', () => {expect(isNight(new Date('2026-12-11T20:59:00Z'))).toBe(false);expect(isNight(new Date('2026-12-11T21:00:00Z'))).toBe(true);});
 it('borne Brent entre 0,85 et 1,35', () => {expect(brentIndex(1,1)).toBe(0.85);expect(brentIndex(200,200)).toBe(1.35);expect(brentIndex(75,75)).toBe(1);});
 it('refuse les distances négatives', () => expect(() => computeFare('moto',-1,5)).toThrow());
});
describe('secours carburant', () => {
 it('utilise Brent en priorité', async () => expect(await resolveFuel(async () => 1.2,690)).toEqual({index:1.2,source:'brent'}));
 it('bascule au ratio pompe/690 en cas de panne', async () => expect(await resolveFuel(async () => {throw new Error();},750)).toEqual({index:750/690,source:'benin'}));
 it('ne bloque pas plus de 450 ms sur Brent', async () => {vi.useFakeTimers();const result = resolveFuel(() => new Promise(() => {}),690);await vi.advanceTimersByTimeAsync(450);expect(await result).toEqual({index:1,source:'benin'});vi.useRealTimers();});
});
describe('marchandises', () => {
 it('applique base 200, sac 150, carton 100, bassine 150, panier 100', () => expect(computeGoods({sac:1,carton:1,bassine:1,panier:1})).toBe(700));
 it('refuse une commande vide', () => expect(() => computeGoods({sac:0,carton:0,bassine:0,panier:0})).toThrow());
});
describe('scolaire par pool', () => {
 it('classique 17h30 : 6500/5200', () => {expect(computeSchool('classique1730',12)).toBe(6500);expect(computeSchool('classique1730',15)).toBe(5200);});
 it('classique 19h : 7000/5600', () => {expect(computeSchool('classique19',12)).toBe(7000);expect(computeSchool('classique19',15)).toBe(5600);});
 it('midi 17h30 : 13000/10400', () => {expect(computeSchool('midi1730',12)).toBe(13000);expect(computeSchool('midi1730',15)).toBe(10400);});
 it('midi 19h : 13500/10800', () => {expect(computeSchool('midi19',12)).toBe(13500);expect(computeSchool('midi19',15)).toBe(10800);});
});
describe('recherche locale', () => {it('trouve les quartiers et priorise Vêdoko', () => {expect(searchPlaces('dandji').some(p => p.detail.includes('Cotonou'))).toBe(true);expect(searchPlaces('vedoko')[0].name).toBe('Carrefour Vêdoko');});});
