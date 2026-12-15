# Glow & Glam Backend

This folder contains the Supabase PostgreSQL migrations, RLS policies, storage configuration, seed SQL, Edge Functions, and legacy Next.js API code.

## Setup

1. Create a Supabase project.
2. Copy the environment variables from `../.env.example` or configure a deployment environment.

## Working with Supabase

```powershell
cd backend
npm install
npx supabase start
npx supabase db reset
npx supabase functions serve
```

Apply the migration and seed data:

```sql
-- In Supabase SQL Editor, run:
supabase/migrations/20261215000000_beauty_shop_backend.sql
supabase/seed.sql
```

Set Edge Function secrets:

```powershell
npx supabase secrets set MPESA_CONSUMER_KEY=... MPESA_CONSUMER_SECRET=... MPESA_SHORTCODE=... MPESA_PASSKEY=... MPESA_CALLBACK_URL=... MPESA_ENVIRONMENT=sandbox
```

Never put `SUPABASE_SERVICE_ROLE_KEY` in frontend environment variables or browser code.

The service-role key must never be placed in frontend code.
