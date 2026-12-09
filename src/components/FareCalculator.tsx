import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bike, Car, Clock, Package, Route, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import PlaceSearch from "@/components/maps/PlaceSearch";
import RouteMap from "@/components/maps/RouteMap";
import { geocodePlace, getRoute, type RouteResult } from "@/lib/geo/places";
import { VEHICLES, computeFare, type VehicleId } from "@/lib/pricing";
import type { Place } from "@/data/geo/landmarks";

type LL = [number, number];
const icons: Record<VehicleId, typeof Car> = { moto: Bike, keke: Truck, eco: Car, confort: Car, colis: Package };

const FareCalculator = () => {
  const [pickup, setPickup] = useState<LL | null>(null);
  const [dropoff, setDropoff] = useState<LL | null>(null);
  const [pickupName, setPickupName] = useState("");
  const [dropoffName, setDropoffName] = useState("");
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [vehicle, setVehicle] = useState<VehicleId>("moto");

  useEffect(() => {
    if (!pickup || !dropoff) { setRoute(null); return; }
    let cancelled = false;
    setLoading(true);
    getRoute(pickup, dropoff).then((r) => { if (!cancelled) setRoute(r); }).finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [pickup, dropoff]);

  const choose = (which: "pickup" | "dropoff") => async (p: Place) => {
    (which === "pickup" ? setPickupName : setDropoffName)(`${p.name} (${p.detail})`);
    const ll = await geocodePlace(p).catch(() => null);
    if (!ll) {
      toast({ title: "Lieu introuvable sur la carte", description: "Touchez la carte pour placer le point manuellement.", variant: "destructive" });
      return;
    }
    (which === "pickup" ? setPickup : setDropoff)(ll);
  };

  const onPick = (which: "pickup" | "dropoff", ll: LL) => {
    if (which === "pickup") { setPickup(ll); setPickupName("Point choisi sur la carte"); }
    else { setDropoff(ll); setDropoffName("Point choisi sur la carte"); }
  };

  const locate = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => { setPickup([pos.coords.latitude, pos.coords.longitude]); setPickupName("Ma position actuelle"); },
      () => toast({ title: "Position indisponible", description: "Autorisez la localisation ou choisissez un lieu.", variant: "destructive" }),
    );
  };

  const selected = VEHICLES.find((v) => v.id === vehicle)!;

  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Route className="h-5 w-5 text-primary" /> Estimez votre course</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <PlaceSearch label="Départ" value={pickupName} onSelect={choose("pickup")} onLocate={locate} />
          <PlaceSearch label="Destination" value={dropoffName} onSelect={choose("dropoff")} />
          <p className="text-xs text-muted-foreground">Astuce : touchez la carte pour placer un point, faites glisser les repères pour ajuster.</p>

          {loading && <p className="text-sm text-muted-foreground">Calcul de l'itinéraire…</p>}
          {route && !loading && (
            <>
              <div className="flex gap-4 text-sm">
                <span className="flex items-center gap-1"><Route className="h-4 w-4 text-primary" />{route.km.toFixed(1)} km</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-primary" />~{Math.max(1, Math.round(route.minutes * selected.speedFactor))} min</span>
              </div>
              <div className="space-y-2" role="radiogroup" aria-label="Type de véhicule">
                {VEHICLES.map((v) => {
                  const Icon = icons[v.id];
                  const active = v.id === vehicle;
                  return (
                    <button key={v.id} type="button" role="radio" aria-checked={active} onClick={() => setVehicle(v.id)}
                      className={`w-full flex items-center justify-between rounded-lg border p-3 transition-colors ${active ? "border-primary bg-primary/10" : "hover:bg-muted"}`}>
                      <span className="flex items-center gap-2 font-medium"><Icon className="h-5 w-5 text-primary" />{v.label}</span>
                      <span className="font-bold">{computeFare(v, route.km).toLocaleString("fr-FR")} FCFA</span>
                    </button>
                  );
                })}
              </div>
              <Button asChild className="w-full">
                <Link to="/boutique">Commander – {computeFare(selected, route.km).toLocaleString("fr-FR")} FCFA</Link>
              </Button>
            </>
          )}
        </div>
        <div className="lg:col-span-3 h-[420px]">
          <RouteMap pickup={pickup} dropoff={dropoff} path={route?.path ?? []} onPick={onPick} />
        </div>
      </CardContent>
    </Card>
  );
};

export default FareCalculator;
