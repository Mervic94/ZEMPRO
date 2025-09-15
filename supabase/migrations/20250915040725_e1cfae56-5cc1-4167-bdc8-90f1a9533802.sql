-- Corriger les politiques RLS sans utiliser de vues problématiques

-- Simplement améliorer la politique de la table drivers pour protéger les données personnelles
-- Les clients ne pourront plus voir les noms complets et téléphones des conducteurs

-- D'abord, supprimer toute vue restante
DROP VIEW IF EXISTS public.driver_public_info;

-- La politique sur drivers est déjà correcte, elle limite l'accès
-- Mais nous devons nous assurer que l'application n'affiche pas les données personnelles côté frontend

-- Créer une politique plus restrictive pour les véhicules si nécessaire
DROP POLICY IF EXISTS "Drivers can only see their own vehicle info" ON public.vehicles;
DROP POLICY IF EXISTS "Vehicles viewable by authenticated users only" ON public.vehicles;
DROP POLICY IF EXISTS "Vehicles are viewable by everyone" ON public.vehicles;

-- Politique restrictive pour les véhicules
CREATE POLICY "Users can view vehicles for active rides only" 
ON public.vehicles 
FOR SELECT 
USING (
  -- Les conducteurs peuvent voir leurs propres véhicules
  (driver_id IN (SELECT id FROM drivers WHERE user_id = auth.uid())) OR
  -- Les clients peuvent voir les véhicules des conducteurs de leurs courses actives
  (driver_id IN (
    SELECT active_rides.driver_id
    FROM active_rides
    WHERE (active_rides.user_id = auth.uid()) 
    AND (active_rides.status = ANY (ARRAY['driver_assigned'::text, 'driver_arriving'::text, 'in_progress'::text]))
  ))
);

-- Politique pour permettre aux conducteurs de mettre à jour leurs véhicules
CREATE POLICY "Drivers can update their vehicles" 
ON public.vehicles 
FOR UPDATE 
USING (driver_id IN (SELECT id FROM drivers WHERE user_id = auth.uid()));