-- Blog + admin schema. Applied once by `npm run db:migrate`.

CREATE TABLE admin_users (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email               text NOT NULL UNIQUE
                        CHECK (email = lower(email) AND length(email) BETWEEN 3 AND 254),
  name                text NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  password_hash       text NOT NULL,
  disabled            boolean NOT NULL DEFAULT false,
  created_at          timestamptz NOT NULL DEFAULT now(),
  password_changed_at timestamptz NOT NULL DEFAULT now()
);

-- Only a SHA-256 of the session token is stored: a leaked database cannot be
-- used to take over a live session.
CREATE TABLE admin_sessions (
  token_hash   text PRIMARY KEY,
  user_id      uuid NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
  created_at   timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL,
  user_agent   text,
  ip           text
);
CREATE INDEX admin_sessions_user_idx ON admin_sessions (user_id);
CREATE INDEX admin_sessions_expires_idx ON admin_sessions (expires_at);

-- Failed sign-ins, used to throttle brute-force attempts.
CREATE TABLE login_attempts (
  id     bigserial PRIMARY KEY,
  bucket text NOT NULL,
  at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX login_attempts_bucket_idx ON login_attempts (bucket, at);

-- Uploaded images live in the database, so one backup covers everything.
CREATE TABLE media (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  mime       text NOT NULL CHECK (mime IN ('image/jpeg', 'image/png', 'image/webp', 'image/gif')),
  size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 5242880),
  data       bytea NOT NULL,
  created_by uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE posts (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  language        text NOT NULL CHECK (language IN ('en', 'ar')),
  slug            text NOT NULL
                    CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 80),
  title           text NOT NULL CHECK (length(title) BETWEEN 10 AND 120),
  excerpt         text NOT NULL CHECK (length(excerpt) BETWEEN 50 AND 300),
  body_md         text NOT NULL CHECK (length(body_md) BETWEEN 1 AND 100000),
  cover_media_id  uuid REFERENCES media(id) ON DELETE SET NULL,
  cover_alt       text CHECK (length(cover_alt) <= 160),
  categories      text[] NOT NULL DEFAULT '{}' CHECK (cardinality(categories) <= 3),
  author_name     text CHECK (length(author_name) <= 80),
  seo_title       text CHECK (length(seo_title) <= 70),
  seo_description text CHECK (length(seo_description) <= 200),
  translation_of  uuid REFERENCES posts(id) ON DELETE SET NULL,
  status          text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at    timestamptz,
  created_by      uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  updated_by      uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (language, slug),
  CHECK (status = 'draft' OR published_at IS NOT NULL)
);
CREATE INDEX posts_live_idx ON posts (language, published_at DESC) WHERE status = 'published';
CREATE INDEX posts_translation_idx ON posts (translation_of);
