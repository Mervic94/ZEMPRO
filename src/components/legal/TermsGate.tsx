import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { CGU_VERSION } from "@/lib/legal/terms";
import { Button } from "@/components/ui/button";
import TermsCheckbox from "./TermsCheckbox";
export default function TermsGate({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();
  const [verifiedUser, setVerifiedUser] = useState<string | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [checking, setChecking] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setAccepted(false); setError("");
    if (!user) { setChecking(false); setVerifiedUser(null); return; }
    setChecking(true);
    supabase.from("cgu_acceptances").select("version").eq("user_id", user.id).eq("version", CGU_VERSION).maybeSingle().then(({ data, error: readError }) => {
      if (!active) return;
      setVerifiedUser(data ? user.id : null);
      setError(readError ? "La vérification des conditions a échoué. Réessayez." : "");
      setChecking(false);
    });
    return () => { active = false; };
  }, [user?.id]);
  const save = async () => {
    if (!accepted || !user) return;
    setSaving(true); setError("");
    const { data, error: saveError } = await supabase.functions.invoke("accept-cgu", { body: { version: CGU_VERSION, accepted: true } });
    if (saveError || !data?.accepted_at) setError("Impossible d’enregistrer votre accord. Réessayez.");
    else setVerifiedUser(user.id);
    setSaving(false);
  };
  if (!user || ["/conditions-utilisation", "/conditions", "/confidentialite", "/mentions-legales"].includes(pathname)) return <>{children}</>;
  if (loading || checking) return <div role="status" className="min-h-screen flex items-center justify-center text-muted-foreground">Vérification de votre compte…</div>;
  if (verifiedUser === user.id) return <>{children}</>;
  return <main className="min-h-screen flex items-center justify-center bg-background p-6"><div className="w-full max-w-lg space-y-6"><h1 className="text-2xl font-bold">Conditions Zempro</h1><p className="text-muted-foreground">Pour poursuivre, veuillez accepter les conditions en vigueur. Votre accord est conservé avec sa date et sa version.</p><TermsCheckbox checked={accepted} onChange={setAccepted} />{error && <p role="alert" className="text-destructive">{error}</p>}<Button onClick={save} disabled={!accepted || saving} className="w-full">{saving ? "Enregistrement…" : "Accepter et continuer"}</Button><Button variant="ghost" onClick={() => supabase.auth.signOut()} className="w-full">Se déconnecter</Button></div></main>;
}
