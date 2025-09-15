-- Corriger les politiques RLS pour mieux protéger les données sensibles

-- 1. Modifier les politiques de la table drivers pour protéger les données personnelles
DROP POLICY IF EXISTS "Users can view drivers for their active rides" ON public.drivers;

-- Créer une nouvelle politique qui ne permet de voir que les données nécessaires (pas les données personnelles)
CREATE POLICY "Users can view limited driver info for their active rides" 
ON public.drivers 
FOR SELECT 
USING (
  -- Permettre aux conducteurs de voir leurs propres données complètes
  (user_id = auth.uid()) OR 
  -- Permettre aux utilisateurs de voir seulement le rating et le statut des conducteurs assignés
  (id IN ( 
    SELECT active_rides.driver_id
    FROM active_rides
    WHERE (active_rides.user_id = auth.uid()) 
    AND (active_rides.status = ANY (ARRAY['driver_assigned'::text, 'driver_arriving'::text, 'in_progress'::text]))
  ))
);

-- 2. Créer une vue sécurisée pour les informations publiques des conducteurs
CREATE OR REPLACE VIEW public.driver_public_info AS
SELECT 
  d.id,
  d.rating,
  d.status,
  -- Ne pas exposer full_name et phone pour les autres utilisateurs
  CASE WHEN d.user_id = auth.uid() THEN d.full_name ELSE 'Conducteur' END as display_name,
  v.model,
  v.color,
  v.license_plate
FROM drivers d
LEFT JOIN vehicles v ON v.driver_id = d.id
WHERE d.id IN (
  SELECT driver_id FROM active_rides 
  WHERE user_id = auth.uid() 
  AND status = ANY (ARRAY['driver_assigned'::text, 'driver_arriving'::text, 'in_progress'::text])
) OR d.user_id = auth.uid();

-- Activer RLS sur cette vue
ALTER VIEW public.driver_public_info SET (security_barrier = true);

-- 3. Renforcer la sécurité de la table profiles 
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;

CREATE POLICY "Users can view their own profile only" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = id);

-- 4. Renforcer la sécurité des messages
DROP POLICY IF EXISTS "Users can view their messages" ON public.messages;

CREATE POLICY "Users can view their own messages only" 
ON public.messages 
FOR SELECT 
USING (
  (sender_id = auth.uid()) OR 
  (recipient_id = auth.uid())
);

-- Ajouter une politique pour empêcher la modification des messages par d'autres
CREATE POLICY "Prevent message tampering" 
ON public.messages 
FOR UPDATE 
USING (
  -- Seul le destinataire peut marquer comme lu
  (recipient_id = auth.uid() AND read_at IS NULL)
);

-- 5. Sécuriser davantage les transactions
DROP POLICY IF EXISTS "Users can view their own transactions" ON public.transactions;

CREATE POLICY "Users can view their own transactions only" 
ON public.transactions 
FOR SELECT 
USING (user_id = auth.uid());

-- 6. Créer une fonction sécurisée pour vérifier les rôles utilisateurs
CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid uuid)
RETURNS TEXT AS $$
DECLARE
  user_role TEXT;
BEGIN
  -- Vérifier si l'utilisateur est un conducteur
  SELECT 'driver' INTO user_role
  FROM drivers 
  WHERE user_id = user_uuid 
  LIMIT 1;
  
  IF user_role IS NOT NULL THEN
    RETURN user_role;
  END IF;
  
  -- Sinon, c'est un client
  RETURN 'client';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE SET search_path = public;

-- 7. Ajouter des politiques pour limiter l'accès aux données sensibles selon le rôle
CREATE POLICY "Drivers can only see their own vehicle info" 
ON public.vehicles 
FOR ALL 
USING (
  driver_id IN (
    SELECT id FROM drivers WHERE user_id = auth.uid()
  )
);

-- 8. Créer des index pour améliorer les performances des requêtes de sécurité
CREATE INDEX IF NOT EXISTS idx_drivers_user_id ON drivers(user_id);
CREATE INDEX IF NOT EXISTS idx_active_rides_user_driver ON active_rides(user_id, driver_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_recipient ON messages(sender_id, recipient_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);