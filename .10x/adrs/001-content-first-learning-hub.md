# ADR 001: Add the learning hub to the existing Next.js app

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

The user approved Phase 1 of the product roadmap: age-based lesson discovery, curated videos and free printables, and a creative sequence-building challenge. The existing site is a small Next.js app; learner progress is browser-local and the backend currently supports parent auth/messages.

## Decision

Keep Phase 1 inside the existing app. Store the curated resource catalog as typed static data. Keep new creative-program state in the active browser session. Embed official YouTube resources through `youtube-nocookie.com` without autoplay, provide direct source links, and label external hosting and attribution.

## Consequences

- No added CMS, database tables, SDKs or child identity data.
- Editorial changes require code deployment, which is acceptable for a small curated catalog.
- External providers can change or remove content; direct links and publisher metadata make failures understandable.
- Paid content waits for server-verified membership and a rights-cleared catalog.
