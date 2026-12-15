# Glow & Glam Backend

This folder contains the Supabase PostgreSQL migrations, RLS policies, storage configuration, seed SQL, Edge Functions, and legacy Next.js API code.

## Setup

1. Create a Supabase project.
2. Copy the environment variables from `../.env.example` or configure a deployment environment.
3. Apply `supabase/migrations/20261215000000_beauty_shop_backend.sql`.
4. Run `supabase/seed.sql`.
5. Deploy Edge Functions from `supabase/functions`.

The service-role key must never be placed in frontend code.
