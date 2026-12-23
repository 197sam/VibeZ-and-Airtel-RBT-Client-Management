-- Run once in Supabase SQL Editor AFTER airtel-clients.sql, before deploying.
-- Existing rows are unaffected. A null logo means no company logo.
BEGIN;
ALTER TABLE public.airtel_clients
  ADD COLUMN IF NOT EXISTS logo text
  CHECK (
    logo IS NULL OR (
      length(logo) <= 20000
      AND logo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+={0,2}$'
    )
  );
COMMIT;
