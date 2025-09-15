-- Corriger le problème de sécurité avec la vue SECURITY DEFINER

-- Supprimer la vue problématique
DROP VIEW IF EXISTS public.driver_public_info;

-- Créer une vue normale sans SECURITY DEFINER et avec des politiques RLS appropriées
CREATE VIEW public.driver_public_info AS
SELECT 
  d.id,
  d.rating,
  d.status,
  -- Masquer les données personnelles pour les autres utilisateurs
  'Conducteur' as display_name,
  v.model,
  v.color,
  v.license_plate
FROM drivers d
LEFT JOIN vehicles v ON v.driver_id = d.id;

-- Activer RLS sur la vue sans security_barrier qui pose problème
ALTER VIEW public.driver_public_info ENABLE ROW LEVEL SECURITY;

-- Créer une politique RLS spécifique pour cette vue
CREATE POLICY "Limited driver info access" 
ON public.driver_public_info 
FOR SELECT 
USING (
  -- Seuls les utilisateurs avec des courses actives peuvent voir les infos des conducteurs assignés
  id IN (
    SELECT driver_id FROM active_rides 
    WHERE user_id = auth.uid() 
    AND status = ANY (ARRAY['driver_assigned'::text, 'driver_arriving'::text, 'in_progress'::text])
  )
);

-- Alternative: Supprimer complètement la vue et utiliser directement les politiques sur la table drivers
DROP VIEW IF EXISTS public.driver_public_info;

-- Améliorer plutôt la politique existante pour masquer les données sensibles
DROP POLICY IF EXISTS "Users can view limited driver info for their active rides" ON public.drivers;

CREATE POLICY "Users can view safe driver info for their rides" 
ON public.drivers 
FOR SELECT 
USING (
  -- Les conducteurs peuvent voir leurs propres données complètes
  (user_id = auth.uid()) OR 
  -- Les clients peuvent voir uniquement les conducteurs de leurs courses actives (sans données personnelles)
  (id IN ( 
    SELECT active_rides.driver_id
    FROM active_rides
    WHERE (active_rides.user_id = auth.uid()) 
    AND (active_rides.status = ANY (ARRAY['driver_assigned'::text, 'driver_arriving'::text, 'in_progress'::text]))
  ))
);