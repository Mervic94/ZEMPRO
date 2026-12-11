REVOKE EXECUTE ON FUNCTION public.accept_current_cgu(text,boolean) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.accept_current_cgu(text,boolean) TO service_role;
CREATE POLICY "Service manages confidential quotes" ON public.fare_quotes FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service manages fuel references" ON public.fuel_references FOR ALL TO service_role USING (true) WITH CHECK (true);