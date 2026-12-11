CREATE TABLE public.cgu_acceptances (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 version text NOT NULL, accepted_at timestamptz NOT NULL DEFAULT now(), source text NOT NULL CHECK (source IN ('email_signup','authenticated')),
 UNIQUE(user_id, version)
);
GRANT SELECT ON public.cgu_acceptances TO authenticated;
GRANT ALL ON public.cgu_acceptances TO service_role;
ALTER TABLE public.cgu_acceptances ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Read own CGU receipts" ON public.cgu_acceptances FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()));
CREATE OR REPLACE FUNCTION public.accept_current_cgu(_version text, _accepted boolean) RETURNS timestamptz LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE accepted_time timestamptz;
BEGIN
 IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 IF _accepted IS DISTINCT FROM true OR _version IS DISTINCT FROM '2026-12-11-v1' THEN RAISE EXCEPTION 'Current terms must be explicitly accepted'; END IF;
 INSERT INTO public.cgu_acceptances(user_id, version, source) VALUES(auth.uid(), _version, 'authenticated') ON CONFLICT(user_id,version) DO NOTHING;
 SELECT accepted_at INTO accepted_time FROM public.cgu_acceptances WHERE user_id = auth.uid() AND version = _version;
 RETURN accepted_time;
END; $$;
REVOKE ALL ON FUNCTION public.accept_current_cgu(text,boolean) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.accept_current_cgu(text,boolean) TO authenticated;
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE chosen_role public.app_role;
BEGIN
 chosen_role := CASE WHEN NEW.raw_user_meta_data->>'role' = 'transporteur' THEN 'transporteur'::public.app_role ELSE 'client'::public.app_role END;
 IF COALESCE(NEW.raw_app_meta_data->>'provider','email') = 'email' THEN
  IF NEW.raw_user_meta_data->>'cgu_accepted' IS DISTINCT FROM 'true' OR NEW.raw_user_meta_data->>'cgu_version' IS DISTINCT FROM '2026-12-11-v1' THEN
   RAISE EXCEPTION 'Vous devez accepter les CGU en vigueur pour vous inscrire';
  END IF;
 END IF;
 INSERT INTO public.profiles(id,full_name,phone) VALUES(NEW.id,COALESCE(NEW.raw_user_meta_data->>'full_name',NEW.raw_user_meta_data->>'name',''),COALESCE(NEW.raw_user_meta_data->>'phone','')) ON CONFLICT(id) DO NOTHING;
 INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,chosen_role) ON CONFLICT(user_id,role) DO NOTHING;
 IF COALESCE(NEW.raw_app_meta_data->>'provider','email') = 'email' THEN
  INSERT INTO public.cgu_acceptances(user_id,version,source) VALUES(NEW.id,'2026-12-11-v1','email_signup') ON CONFLICT(user_id,version) DO NOTHING;
 END IF;
 RETURN NEW;
END; $$;
CREATE TABLE public.fare_quotes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), request jsonb NOT NULL, result jsonb NOT NULL,
 rate_key text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), expires_at timestamptz NOT NULL DEFAULT now() + interval '15 minutes'
);
GRANT ALL ON public.fare_quotes TO service_role;
ALTER TABLE public.fare_quotes ENABLE ROW LEVEL SECURITY;
CREATE INDEX fare_quotes_rate_key_created_idx ON public.fare_quotes(rate_key,created_at);
CREATE TABLE public.fuel_references (
 id text PRIMARY KEY CHECK(id IN ('brent','benin')), value numeric NOT NULL CHECK(value > 0), source text NOT NULL,
 observed_at timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.fuel_references TO service_role;
ALTER TABLE public.fuel_references ENABLE ROW LEVEL SECURITY;
CREATE TRIGGER fuel_references_updated BEFORE UPDATE ON public.fuel_references FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
ALTER TABLE public.orders ADD COLUMN quote_id uuid REFERENCES public.fare_quotes(id);
CREATE UNIQUE INDEX orders_quote_id_unique ON public.orders(quote_id) WHERE quote_id IS NOT NULL;
CREATE OR REPLACE FUNCTION public.protect_quote_order() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 IF (NEW.quote_id IS NOT NULL OR (TG_OP = 'UPDATE' AND OLD.quote_id IS NOT NULL)) AND COALESCE(current_setting('request.jwt.claim.role',true),current_setting('request.jwt.claims',true)::jsonb->>'role','') IS DISTINCT FROM 'service_role' AND current_user NOT IN ('postgres','supabase_admin') THEN
  RAISE EXCEPTION 'Les commandes sur devis sont gérées uniquement par Zempro';
 END IF;
 RETURN NEW;
END; $$;
CREATE TRIGGER protect_quote_order BEFORE INSERT OR UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.protect_quote_order();
REVOKE SELECT ON public.pricing_zones, public.dynamic_pricing, public.peak_hours FROM anon, authenticated;
GRANT ALL ON public.pricing_zones, public.dynamic_pricing, public.peak_hours TO service_role;