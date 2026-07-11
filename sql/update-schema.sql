-- Migration : ajout des colonnes program, speciality, year
-- Exécuter dans l'éditeur SQL de Supabase

ALTER TABLE modules ADD COLUMN program TEXT;
ALTER TABLE modules ADD COLUMN speciality TEXT;
ALTER TABLE modules ADD COLUMN year INT;

-- Remplissage à partir des slugs (adapter selon vos données)
-- Programme
UPDATE modules SET program = 'TSG' WHERE slug LIKE '%tsg%';
UPDATE modules SET program = 'AA'  WHERE program IS NULL;

-- Année (2e chiffre du nombre dans le slug)
UPDATE modules SET year = 1 WHERE slug ~ '^[a-z]+1[0-9]{2}';
UPDATE modules SET year = 2 WHERE slug ~ '^[a-z]+2[0-9]{2}';

-- Spécialité
UPDATE modules SET speciality = 'transversal'  WHERE slug ~ '^egt';
UPDATE modules SET speciality = 'tronc-commun' WHERE slug LIKE '%-1a';
UPDATE modules SET speciality = 'commerce'     WHERE slug LIKE '%-commerce';
UPDATE modules SET speciality = 'gestion'      WHERE slug LIKE '%-gestion';
UPDATE modules SET speciality = 'comptabilite' WHERE slug LIKE '%-compta';
UPDATE modules SET speciality = 'rh'           WHERE slug LIKE '%-rh';
UPDATE modules SET speciality = 'bureau'       WHERE slug LIKE '%-office';
