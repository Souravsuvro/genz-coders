# Supabase + Better Auth setup (free)

GENZ CODERS stores parent accounts and the contact **inbox** in **Supabase Postgres** (free tier). No paid email service is required to receive parent messages.

## 1. Create a free Supabase project

1. Go to [https://supabase.com](https://supabase.com) → New project.
2. Set a strong database password and save it.
3. Wait until the project is ready.

## 2. Run the SQL migration

1. Supabase Dashboard → **SQL Editor** → New query.
2. Paste the full contents of `supabase/migrations/001_auth_and_inbox.sql`.
3. Run. You should see tables: `user`, `session`, `account`, `verification`, `parent_messages`, `learner_progress`.

## 3. Connection string

1. Project Settings → **Database** → Connection string → **URI**.
2. Prefer the **Transaction** pooler (port **6543**) for Vercel.
3. Put it in `.env.local` as `DATABASE_URL=...` (local) and in Vercel → Environment Variables (production).

## 4. Better Auth secrets

```bash
openssl rand -base64 32
```

```env
BETTER_AUTH_SECRET=<paste>
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

On Vercel set:

```env
BETTER_AUTH_URL=https://genz-coders.vercel.app
NEXT_PUBLIC_APP_URL=https://genz-coders.vercel.app
```

## 5. Free server-stored inbox (no Resend required)

| Path | What happens |
|------|----------------|
| Parent signs up / in at `/login` | Row in `user` + `account` |
| Parent posts `/contact` | Row in `parent_messages` (scoped to their `user_id`) |
| You read messages | Supabase → **Table Editor** → `parent_messages` **or** sign in as `souravsuvra007@gmail.com` and open `/inbox` |

This is **free**. You only need a paid/email provider if you want automatic password-reset emails.

### Optional later: Resend (free tier)

- 100 emails/day free at [resend.com](https://resend.com)
- Wire `sendResetPassword` in Better Auth when you want real reset links
- Not required for the inbox

## 6. Local run

```bash
cp .env.example .env.local
# fill DATABASE_URL + BETTER_AUTH_SECRET
npm install
npm run dev
```

## 7. Production (Vercel)

Add the same env vars. Redeploy. Confirm `/login` can create an account and `/contact` saves a row you can see in Supabase.
