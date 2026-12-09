# GENZ CODERS

Block-coding lessons for kids aged **6–12**. Stack move / turn / collect / repeat blocks, run the program, and watch a critter collect stars.

**Product designer and developer:** Sourav Sarker Suvra  
**Contact:** souravsuvra007@gmail.com · WhatsApp 01771963375

## Product routes

| Route | Purpose |
|-------|---------|
| `/` | Landing + free games showcase |
| `/games` | Pattern Echo, Fix the Bug, Path Puzzle, Code a Creature Dance |
| `/games/creature-lab` | Code a Creature Dance — build and run an action sequence |
| `/learn` | 16 meadow missions |
| `/resources` | Age-filtered videos and free printable learning resources |
| `/join` | Membership · 499 BDT |
| `/guide` | Parent documentation |
| `/login` | Parent sign-up / sign-in (Better Auth) |
| `/contact` | Signed-in parent messages → Supabase inbox |
| `/inbox` | Studio-only message reader |
| `/about` | Studio bio |
| `/plan` | Scratch gap + roadmap |

## Auth + free inbox (Supabase)

Parent accounts use **Better Auth** + **Supabase Postgres** (free tier).

1. Create a Supabase project.
2. Run `supabase/migrations/001_auth_and_inbox.sql` in the SQL Editor.
3. Copy `.env.example` → `.env.local` and set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`.
4. `npm install && npm run dev`

**Free inbox (no Resend required):** messages save to `parent_messages`. Read them in Supabase Table Editor or at `/inbox` when signed in as `souravsuvra007@gmail.com`.

Full steps: [docs/SUPABASE-AUTH-SETUP.md](docs/SUPABASE-AUTH-SETUP.md)

## Local run

```bash
npm install
cp .env.example .env.local   # add Supabase + auth secrets
npm run dev
```

## Deploy (Vercel)

Set the same env vars on Vercel. Use the Supabase **transaction pooler** URI (port 6543) for serverless.

---

GENZ CODERS — coding lessons, not a game.
