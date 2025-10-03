-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'transporteur', 'client');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create function to get user's primary role
CREATE OR REPLACE FUNCTION public.get_primary_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role
  FROM public.user_roles
  WHERE user_id = _user_id
  ORDER BY 
    CASE role
      WHEN 'admin' THEN 1
      WHEN 'transporteur' THEN 2
      WHEN 'client' THEN 3
    END
  LIMIT 1
$$;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Migrate existing data: all drivers become transporteurs
INSERT INTO public.user_roles (user_id, role)
SELECT user_id, 'transporteur'::app_role
FROM public.drivers
ON CONFLICT (user_id, role) DO NOTHING;

-- Migrate existing data: all users who are not drivers become clients
INSERT INTO public.user_roles (user_id, role)
SELECT DISTINCT u.id, 'client'::app_role
FROM auth.users u
WHERE NOT EXISTS (
  SELECT 1 FROM public.drivers d WHERE d.user_id = u.id
)
ON CONFLICT (user_id, role) DO NOTHING;

-- Update get_user_role function to use new table
CREATE OR REPLACE FUNCTION public.get_user_role(user_uuid UUID)
RETURNS TEXT
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role::text
  FROM public.user_roles
  WHERE user_id = user_uuid
  ORDER BY 
    CASE role
      WHEN 'admin' THEN 1
      WHEN 'transporteur' THEN 2
      WHEN 'client' THEN 3
    END
  LIMIT 1
$$;