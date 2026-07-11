-- Schema Supabase pour Formation Pro
-- Exécuter dans l'éditeur SQL de Supabase

-- 1. Modules
CREATE TABLE modules (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  slug TEXT UNIQUE NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Chapitres
CREATE TABLE chapitres (
  id BIGSERIAL PRIMARY KEY,
  module_id BIGINT REFERENCES modules(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  ordre INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Ressources (supports PDF, liens, etc.)
CREATE TABLE ressources (
  id BIGSERIAL PRIMARY KEY,
  chapitre_id BIGINT REFERENCES chapitres(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  file_url TEXT,
  type TEXT DEFAULT 'pdf',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Videos (YouTube)
CREATE TABLE videos (
  id BIGSERIAL PRIMARY KEY,
  chapitre_id BIGINT REFERENCES chapitres(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  youtube_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Quiz
CREATE TABLE quiz (
  id BIGSERIAL PRIMARY KEY,
  chapitre_id BIGINT REFERENCES chapitres(id) ON DELETE CASCADE NOT NULL,
  title TEXT DEFAULT 'Quiz du chapitre',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Questions d'un quiz
CREATE TABLE questions_quiz (
  id BIGSERIAL PRIMARY KEY,
  quiz_id BIGINT REFERENCES quiz(id) ON DELETE CASCADE NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_index INT NOT NULL,
  ordre INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index pour les slugs
CREATE INDEX idx_modules_slug ON modules(slug);
CREATE INDEX idx_chapitres_module ON chapitres(module_id);
CREATE INDEX idx_ressources_chapitre ON ressources(chapitre_id);
CREATE INDEX idx_videos_chapitre ON videos(chapitre_id);
CREATE INDEX idx_quiz_chapitre ON quiz(chapitre_id);
CREATE INDEX idx_questions_quiz ON questions_quiz(quiz_id);
