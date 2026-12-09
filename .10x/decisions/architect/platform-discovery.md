# [DISCOVERED] Platform architecture

- Framework: Next.js 15.5 App Router, React 19, TypeScript strict mode, Tailwind configured; most current learner pages are client components.
- Routes: landing, games and three game routes, learn, join, guide, login, contact, inbox, about, plan, play.
- Learning domain: `src/lib/missions.ts` defines 16 missions; `src/lib/academy.ts` contains save normalization, localStorage persistence, progression math and simulation; `src/components/LearnSession.tsx` and `Stage.tsx` drive the block-based experience.
- Games: `src/lib/games.ts` and routes under `src/app/games/`.
- Persistence: learner stars, cleared lessons, character, and club payment receipt currently live in browser localStorage (`genz-coders-save-v1`). Cloud progress is only mentioned as optional in the SQL migration; no route for it was found in this scan.
- Backend: Better Auth with a `pg` connection to Supabase Postgres; `/api/messages` handles the parent inbox. SQL migration defines auth, parent message and optional progress tables.
- Deploy: Vercel-oriented Next config, security headers, README instructions; no CI workflow found in initial listing.
- Existing UI uses shared `Shell`, `ProgressTrack`, design tokens and CSS in `globals.css` / `home-games.css`.
- No `.10x` state, AGENTS.md, app-builder clone, asset library, PDF endpoint, or video library was found in the initial scan.

Constraints: use existing React/CSS conventions; preserve current routes and local progress behavior unless separately scoped. Do not promise secure paid access while membership is only client-side. Verify source licenses and age relevance before publishing third-party resources. Avoid storing child-identifiable data without a product/privacy decision. The user approved the Phase 1 learning hub design documented in `.10x/decisions/architect/learning-hub.md`.
