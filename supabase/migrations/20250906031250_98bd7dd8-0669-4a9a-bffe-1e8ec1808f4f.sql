-- Fix critical security issues identified in scan

-- 1. Restrict access to drivers table - only allow viewing for active ride relationships
DROP POLICY IF EXISTS "Drivers are viewable by everyone" ON public.drivers;

CREATE POLICY "Users can view drivers for their active rides"
ON public.drivers 
FOR SELECT 
USING (
  id IN (
    SELECT driver_id 
    FROM public.active_rides 
    WHERE user_id = auth.uid() 
    AND status IN ('driver_assigned', 'driver_arriving', 'in_progress')
  )
  OR user_id = auth.uid()
);

-- 2. Fix deliveries table - restrict access to customer and assigned driver only
DROP POLICY IF EXISTS "Utilisateurs peuvent voir leurs livraisons" ON public.deliveries;

CREATE POLICY "Users can view their own deliveries"
ON public.deliveries 
FOR SELECT 
USING (
  user_id = auth.uid() 
  OR driver_id IN (
    SELECT id FROM public.drivers WHERE user_id = auth.uid()
  )
);

CREATE POLICY "Users can update their assigned deliveries"
ON public.deliveries 
FOR UPDATE 
USING (
  user_id = auth.uid() 
  OR driver_id IN (
    SELECT id FROM public.drivers WHERE user_id = auth.uid()
  )
);

-- 3. Add RLS policies for dynamic_pricing table
CREATE POLICY "Only admins can view pricing strategies"
ON public.dynamic_pricing 
FOR SELECT 
USING (false); -- No one can read pricing data for now - admin access should be implemented separately

CREATE POLICY "Only admins can manage pricing"
ON public.dynamic_pricing 
FOR ALL 
USING (false); -- No one can modify pricing data for now - admin access should be implemented separately

-- 4. Add proper RLS policies for tables that had RLS enabled but no policies
-- Fix peak_hours table
CREATE POLICY "Peak hours viewable by authenticated users only"
ON public.peak_hours 
FOR SELECT 
TO authenticated
USING (true);

-- Fix pricing_zones table  
CREATE POLICY "Pricing zones viewable by authenticated users only"
ON public.pricing_zones 
FOR SELECT 
TO authenticated
USING (true);

-- Fix stations table
CREATE POLICY "Stations viewable by authenticated users only"
ON public.stations 
FOR SELECT 
TO authenticated
USING (true);

-- Fix vehicles table
CREATE POLICY "Vehicles viewable by authenticated users only"
ON public.vehicles 
FOR SELECT 
TO authenticated
USING (true);

-- Fix shop_items table
DROP POLICY IF EXISTS "Tout le monde peut voir les articles" ON public.shop_items;

CREATE POLICY "Shop items viewable by authenticated users only"
ON public.shop_items 
FOR SELECT 
TO authenticated
USING (true);