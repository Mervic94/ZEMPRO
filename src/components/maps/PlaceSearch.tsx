import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { searchPlaces } from "@/lib/geo/places";
import type { Place } from "@/data/geo/landmarks";

interface Props { label: string; value: string; onSelect: (p: Place) => void; onLocate?: () => void; }

export default function PlaceSearch({ label, value, onSelect, onLocate }: Props) {
  const [text, setText] = useState(value);
  const [open, setOpen] = useState(false);
  const results = useMemo(() => searchPlaces(text), [text]);
  const shown = open && results.length > 0;
  return (
    <div className="relative">
      <label className="text-sm font-medium mb-1 block">{label}</label>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
        <Input
          aria-label={label}
          className="pl-9"
          placeholder="Quartier, carrefour, marché…"
          value={open ? text : value || text}
          onChange={(e) => { setText(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
      </div>
      {onLocate && (
        <button type="button" onClick={onLocate} className="text-xs text-primary mt-1 hover:underline">
          Utiliser ma position actuelle
        </button>
      )}
      {shown && (
        <ul role="listbox" className="absolute z-[1000] mt-1 w-full max-h-64 overflow-auto rounded-md border bg-popover shadow-lg">
          {results.map((p, i) => (
            <li key={`${p.name}-${p.detail}-${i}`}>
              <button
                type="button"
                role="option"
                aria-selected={false}
                className="w-full text-left px-3 py-2 hover:bg-muted"
                onMouseDown={(e) => { e.preventDefault(); setText(p.name); setOpen(false); onSelect(p); }}
              >
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.detail}</div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
