import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
export default function TermsCheckbox({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return <div className="flex items-start gap-3"><Checkbox id="accept-cgu" checked={checked} onCheckedChange={v => onChange(v === true)} className="mt-1" /><label htmlFor="accept-cgu" className="text-sm leading-6">J’ai lu et j’accepte les <Link to="/conditions-utilisation" target="_blank" rel="noopener noreferrer" className="text-primary underline">Conditions Générales d’Utilisation</Link>, le barème de probité et le règlement de fidélité Zempro.</label></div>;
}
