# Glow & Glam Beauty Store

A full-stack Next.js beauty e-commerce application with Prisma/PostgreSQL, secure sessions, product APIs, checkout, M-Pesa STK Push callback handling, and an admin dashboard.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Local setup

1. Install Node.js LTS and PostgreSQL.
2. Copy `.env.example` to `.env.local` and configure `DATABASE_URL` and `AUTH_SECRET`.
3. Install dependencies: `npm install`
4. Generate Prisma: `npm run db:generate`
5. Create the database: `npm run db:migrate`
6. Seed sample data: `npm run db:seed`
7. Start the website: `npm run dev`

Open `http://localhost:3000`. The admin dashboard is at `http://localhost:3000/admin`.

## Seed administrator

The seed script creates:

- Email: `admin@glowandglam.example`
- Password: `Admin123!`

Change these credentials immediately after database setup.

## M-Pesa sandbox

Configure `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_SHORTCODE`, `MPESA_PASSKEY`, `MPESA_CALLBACK_URL`, and `MPESA_ENVIRONMENT=sandbox`. The callback must be publicly accessible; use a Vercel deployment or HTTPS tunnel for local callback testing. Never confirm M-Pesa payment on the frontend alone.

# Supabase backend setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the anon key).
4. Set `SUPABASE_SERVICE_ROLE_KEY` only on the server and never in browser code.
5. Apply `supabase/migrations/20261215000000_beauty_shop_backend.sql` in the Supabase SQL Editor or through the Supabase CLI.
6. Run `supabase/seed.sql` to add sample categories and products.
7. Deploy `supabase/functions/mpesa-stk-push` and `supabase/functions/mpesa-callback`.
8. Add M-Pesa secrets using `supabase secrets set`.

No database connection is claimed until the real project URL and publishable key are configured and a live query succeeds.

## Supabase frontend setup

Copy `../.env.example` to `.env.local` and configure:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` or `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Run:

```powershell
npm install
npm run dev
```

The storefront is available at `http://localhost:3000`, with authentication at `/auth`, account at `/account`, shop at `/shop`, cart at `/cart`, and checkout at `/checkout`.

## Supabase RLS

The migration enables RLS across application tables, protects administrator operations with a non-recursive `is_admin()` helper, and provides public read access for active storefront records. Storage buckets and avatar policies are included.

## M-Pesa secrets

```bash
supabase secrets set MPESA_CONSUMER_KEY=... MPESA_CONSUMER_SECRET=... MPESA_SHORTCODE=... MPESA_PASSKEY=... MPESA_CALLBACK_URL=... MPESA_ENVIRONMENT=sandbox
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
