import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { COTONOU_CENTER } from "@/data/geo/landmarks";

const pin = (color: string) =>
  L.divIcon({
    className: "",
    html: `<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${color};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,.4)"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 22],
  });

type LL = [number, number];
interface Props {
  pickup: LL | null; dropoff: LL | null; path: LL[];
  onPick: (which: "pickup" | "dropoff", ll: LL) => void;
}

function Fit({ pickup, dropoff, path }: Omit<Props, "onPick">) {
  const map = useMap();
  useEffect(() => {
    const pts = path.length > 1 ? path : [pickup, dropoff].filter(Boolean) as LL[];
    map.invalidateSize();
    if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { padding: [40, 40] });
    else if (pts.length === 1) map.setView(pts[0], 15);
  }, [map, pickup, dropoff, path]);
  return null;
}

function ClickToPlace({ pickup, onPick }: { pickup: LL | null; onPick: Props["onPick"] }) {
  useMapEvents({ click: (e) => onPick(pickup ? "dropoff" : "pickup", [e.latlng.lat, e.latlng.lng]) });
  return null;
}

export default function RouteMap({ pickup, dropoff, path, onPick }: Props) {
  const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
  return (
    <MapContainer center={COTONOU_CENTER} zoom={13} className="h-full w-full rounded-lg z-0" scrollWheelZoom>
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="© OpenStreetMap contributors" />
      {pickup && (
        <Marker position={pickup} icon={pin("#16a34a")} draggable
          eventHandlers={{ dragend: (e) => { const p = e.target.getLatLng(); onPick("pickup", [p.lat, p.lng]); } }} />
      )}
      {dropoff && (
        <Marker position={dropoff} icon={pin("#dc2626")} draggable
          eventHandlers={{ dragend: (e) => { const p = e.target.getLatLng(); onPick("dropoff", [p.lat, p.lng]); } }} />
      )}
      {path.length > 1 && <Polyline positions={path} pathOptions={{ color: primary ? `hsl(${primary})` : "#16a34a", weight: 5 }} />}
      <Fit pickup={pickup} dropoff={dropoff} path={path} />
      <ClickToPlace pickup={pickup} onPick={onPick} />
    </MapContainer>
  );
}
