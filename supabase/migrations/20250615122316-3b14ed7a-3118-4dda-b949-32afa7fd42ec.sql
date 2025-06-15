
-- Cette requête optimise la table de localisation des conducteurs.
-- D'abord, elle nettoie les anciennes localisations en double, ne gardant que la plus récente pour chaque conducteur.
WITH ranked_locations AS (
  SELECT
    id,
    driver_id,
    ROW_NUMBER() OVER (PARTITION BY driver_id ORDER BY "timestamp" DESC) as rn
  FROM
    public.driver_locations
)
DELETE FROM public.driver_locations
WHERE id IN (
  SELECT id FROM ranked_locations WHERE rn > 1
);

-- Ensuite, elle ajoute une contrainte pour s'assurer qu'il n'y ait plus qu'une seule entrée de localisation par conducteur.
-- Cela rend les mises à jour de position beaucoup plus efficaces.
ALTER TABLE public.driver_locations
ADD CONSTRAINT driver_locations_driver_id_key UNIQUE (driver_id);
