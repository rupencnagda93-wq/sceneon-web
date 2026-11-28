# SceneOn Web (Next.js + Supabase) — No-PC Cloud Deployment Guide

This folder contains the complete, deployable **Next.js (App Router + TypeScript + Tailwind CSS)** marketing website, live `/join/[code]` Web Invite Cards, and `/api/waitlist` Supabase endpoint.

## Deploy From Your Phone Browser in 10 Minutes (Free Tiers)

### Step 1: Set Up Supabase (Database)
1. Open [supabase.com](https://supabase.com) and create a free project.
2. Go to **SQL Editor** → paste the contents of `supabase/schema.sql` → click **Run**.
3. Go to **Project Settings → API** and copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)

### Step 2: Upload to GitHub
1. Create a new repository on [github.com](https://github.com) (e.g., `sceneon-web`).
2. Upload the files inside this folder (`package.json`, `src/`, `next.config.mjs`, etc.).

### Step 3: Deploy Live on Vercel
1. Open [vercel.com](https://vercel.com), sign in with GitHub, and click **Add New Project → Import `sceneon-web`**.
2. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_APP_URL` (your Vercel URL or custom domain like `https://sceneon.app`)
3. Tap **Deploy** — your live marketing site, waitlist, and `/join/goa-26` + `/join/sec-9x2` Web Invite Cards will be live in ~60 seconds!
