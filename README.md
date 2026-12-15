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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
