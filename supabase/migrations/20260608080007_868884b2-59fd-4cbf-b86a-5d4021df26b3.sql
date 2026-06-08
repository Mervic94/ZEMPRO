
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _role public.app_role;
  _full_name text;
  _phone text;
BEGIN
  -- Déterminer le rôle (depuis raw_user_meta_data ou 'client' par défaut)
  BEGIN
    _role := COALESCE(
      NULLIF(NEW.raw_user_meta_data->>'role','')::public.app_role,
      'client'::public.app_role
    );
  EXCEPTION WHEN others THEN
    _role := 'client'::public.app_role;
  END;

  _full_name := COALESCE(
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'name',
    TRIM(CONCAT(NEW.raw_user_meta_data->>'given_name',' ',NEW.raw_user_meta_data->>'family_name')),
    ''
  );
  _phone := COALESCE(NEW.raw_user_meta_data->>'phone','');

  -- Créer le profil s'il n'existe pas
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (NEW.id, _full_name, _phone)
  ON CONFLICT (id) DO NOTHING;

  -- Assigner le rôle s'il n'existe pas déjà
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, _role)
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Backfill: créer profils et rôles manquants pour utilisateurs existants
INSERT INTO public.profiles (id, full_name, phone)
SELECT u.id,
       COALESCE(u.raw_user_meta_data->>'full_name', u.raw_user_meta_data->>'name', ''),
       COALESCE(u.raw_user_meta_data->>'phone','')
FROM auth.users u
LEFT JOIN public.profiles p ON p.id = u.id
WHERE p.id IS NULL;

INSERT INTO public.user_roles (user_id, role)
SELECT u.id, 'client'::public.app_role
FROM auth.users u
LEFT JOIN public.user_roles r ON r.user_id = u.id
WHERE r.user_id IS NULL;
