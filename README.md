# Turkey e-Visa MVP

Minimal single-page visa application demo for Turkey. Built with Next.js, TypeScript, and Tailwind.

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

## Deploy to Vercel
1. Push this folder to a new GitHub repo
2. Go to vercel.com → Add New Project → import the repo
3. Vercel auto-detects Next.js, click Deploy
4. Live in ~60 seconds

## What's mocked / what to add for real use
- `/app/api/apply/route.ts` just generates a reference number — no database yet.
  Add Postgres (Neon or Supabase both have free tiers, and pair well with Vercel)
  before accepting real applications.
- No file upload for documents yet.
- No payment processing (Stripe would be the natural add).
