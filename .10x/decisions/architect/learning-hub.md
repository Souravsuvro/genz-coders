# Phase 1 learning hub architecture

**Status:** Approved design, 2026-12-09.

## Decision

Extend the existing Next.js monolith. Keep lesson/resource metadata as typed, reviewable static content in `src/lib/`; use existing local state for learner progress; add a resource route and one self-contained creative challenge route. Do not add an external CMS, database schema, or new service for a small curated catalog.

## Boundaries and data flow

- `src/lib/resources.ts` owns curator-written resource metadata: title, host, age band, duration, type, URL, and attribution.
- `/resources` renders the curated video/printable catalog. YouTube videos use `youtube-nocookie.com` embeds with autoplay disabled and a direct watch link fallback.
- `/learn` retains the existing mission simulator and adds age-band filtering over mission metadata.
- `/games/creature-lab` owns temporary program state in React; character actions are local to the session. No child identity is stored or sent to a server.
- `Shell` exposes the resource hub and creative challenge as global navigation paths.

## Alternatives

1. Typed static catalog in the current app — simplest, low-cost, reviewable; selected for a small curated library.
2. Supabase-backed content CMS — easier editorial updates, but introduces schema, auth and operational scope without a current content team workflow.
3. Headless CMS — flexible content model but adds vendor and deployment complexity before demand is demonstrated.

## Failure modes and handling

- Embedded provider unavailable: show source link and clear retry/fallback path.
- Video unavailable: direct watch link and other curated lessons remain available.
- Empty age filter: show a clear empty state and retain a way to see all lessons.
- Browser storage blocked: challenge still works for the current session; do not require persistence.
- Future membership: never gate paid downloads with `localStorage`; require authenticated server-side entitlement checks and rights-cleared files.
