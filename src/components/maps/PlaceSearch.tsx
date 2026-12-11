import { useEffect, useId, useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { searchPlaces } from "@/lib/geo/places";
import type { Place } from "@/data/geo/landmarks";

interface Props { label: string; value: string; onSelect: (p: Place) => void; onLocate?: () => void; onEdit?: () => void; }

export default function PlaceSearch({ label, value, onSelect, onLocate, onEdit }: Props) {
  const inputId = useId();
  const [text, setText] = useState(value);
  const [open, setOpen] = useState(false);
  useEffect(() => { if (value) setText(value); }, [value]);
  const results = useMemo(() => searchPlaces(text), [text]);
  const shown = open && results.length > 0;
  return (
    <div className="relative">
      <label htmlFor={inputId} className="text-sm font-medium mb-1 block">{label}</label>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
        <Input
          id={inputId}
          aria-label={label}
          role="combobox"
          aria-expanded={shown}
          aria-controls={`${inputId}-results`}
          autoComplete="off"
          className="pl-9"
          placeholder="Quartier, carrefour, marché…"
          value={open ? text : value || text}
          onChange={(e) => { setText(e.target.value); setOpen(true); onEdit?.(); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />
      </div>
      {onLocate && (
        <Button type="button" variant="link" onClick={onLocate} className="h-auto p-0 text-xs mt-1">
          Utiliser ma position actuelle
        </Button>
      )}
      {shown && (
        <ul id={`${inputId}-results`} role="listbox" className="absolute z-[1000] mt-1 w-full max-h-64 overflow-auto rounded-md border bg-popover shadow-lg">
          {results.map((p, i) => (
            <li key={`${p.name}-${p.detail}-${i}`}>
              <Button variant="ghost"
                type="button"
                role="option"
                aria-selected={false}
                className="w-full h-auto block whitespace-normal text-left px-3 py-2 hover:bg-muted"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => { setText(p.name); setOpen(false); onSelect(p); }}
              >
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.detail}</div>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
