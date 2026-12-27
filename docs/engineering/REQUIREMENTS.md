# Requirements completion register — genz-coders

| Field | Value |
|---|---|
| Repository | [Souravsuvro/genz-coders](https://github.com/Souravsuvro/genz-coders) |
| Default branch | `main` |
| Visibility | public |
| Primary language | TypeScript |
| Last push seen | 2026-12-27 |
| Audit date | 2026-12-27 |
| Auditor | Requirements pass under the github-ops rules. Tree, README, and open PRs. Not a runtime test. |
| Source of truth | This file for scope. Existing non-boilerplate `AGENTS.md` / `CLAUDE.md` / `PLANNING.md` still win on contributor mechanics. |

## Purpose

Block-coding lessons for children aged 6–12. A critter follows stacked blocks (move, turn, collect, repeat). This is an education product, not a general game studio and not a SaaS template.

- **Live:** https://genz-coders.vercel.app
- **Host:** Vercel (Next.js). No Netlify, no Wix, no Android build in this repo.
- **Stack evidence:** Next.js, TypeScript, Tailwind, Better Auth, Supabase Postgres.
- **GitHub description:** GENZ CODERS - Fun, game-like coding platform for kids aged 6-12. Learn coding through adventures, challenges, and colorful block coding.

## How a human or an agent must use this file

1. Do not start work that has no requirement ID below.
2. If the task is missing, add a requirement with status `NOT_STARTED` in the same PR, before the code.
3. Do not move a requirement to `DONE` without evidence (path, test command, or URL).
4. Status values: `DONE`, `PARTIAL`, `NOT_STARTED`, `FROZEN`, `OUT_OF_SCOPE`, `OPEN`, `UNVERIFIED`.
5. `OPEN` means an existing branch or pull request already tracks it. Do not start a second solution.
6. Do not merge to the default branch unless the owner explicitly says to merge.
7. Bot branches are not product branches: `dependabot/*`, `imgbot`, `gh-pages`. Never commit product work onto them.

## Branches at audit time

Human or long-lived branches (this register is committed here):

- `ci-and-tests`
- `codex/platform-discovery-state`
- `main` **(default)**
- `staging/play-meadow-10x`

Bot or publish branches (left untouched on purpose):

- None.

## Open pull requests (do not merge from a docs pass)

- #3 Staging: Play Meadow (do not merge yet) (`staging/play-meadow-10x` → `main`, draft)

## Register

### REQ-GC-001 — Audience and product type

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The product shall teach coding to children aged 6–12 by stacking blocks and running them against a critter. It shall not be repositioned as a general game, a teen IDE, or an AI-agent platform.
- **Rationale:** The README and public description fix the audience. Agents repeatedly drift into extra games or adult tooling.
- **Acceptance:**
  - [x] README states ages 6–12 and block coding
  - [x] Public description matches that audience
  - [ ] Age gate or parent-facing copy reviewed against every new screen
- **Evidence:** README.md product routes; GitHub description.
- **Stop rule:** Do not add chatbots, accounts for children, or competitive leaderboards. Parent accounts only.

### REQ-GC-002 — Fixed route map

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** The site shall expose only the documented routes: `/`, `/games`, `/games/creature-lab`, `/learn` (16 meadow missions), `/resources`, `/join`, `/guide`, `/login`, `/contact`, `/inbox`, `/about`, `/plan`.
- **Rationale:** A fixed map stops agents inventing parallel apps inside the same repo.
- **Acceptance:**
  - [x] README lists this route table
  - [ ] Each route still renders after the latest commit (not re-tested in this audit)
- **Evidence:** README.md ## Product routes.
- **Stop rule:** Do not add `/admin`, `/ai`, `/shop`, or a second lesson engine. Extend a listed route or add a requirement first.

### REQ-GC-003 — Membership commercial rules

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** Membership shall remain 499 BDT per month for one child and 30-day browser access, with manual payment verification. Agents shall not replace the existing payment rail with Stripe, Whop, Paddle, or an international checkout.
- **Rationale:** The price is part of the Bangladesh offer. Swapping processors is a business change, not a refactor.
- **Acceptance:**
  - [x] `/join` is the membership route and README states 499 BDT
  - [ ] Payment instructions in the join flow re-read before any copy change
  - [ ] No new payment SDK added
- **Evidence:** README.md membership line. Payment-rail code was not re-audited line by line in this pass.
- **Stop rule:** Do not 'upgrade' billing. If the rail is wrong, open a requirement change; do not guess.

### REQ-GC-004 — Parent auth and inbox

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** Parent accounts shall use Better Auth plus Supabase Postgres. Contact messages shall persist to `parent_messages`. `/inbox` shall be readable by the studio account only.
- **Rationale:** Children must not get free-form accounts. The inbox is an operator tool.
- **Acceptance:**
  - [x] README specifies Better Auth, Supabase, and `supabase/migrations/001_auth_and_inbox.sql`
  - [x] `supabase/` and `.env.example` exist
  - [x] Inbox reader is documented as the studio email only
- **Evidence:** README.md Auth + free inbox; repo tree `supabase/`, `.env.example`.
- **Stop rule:** Do not add child login, OAuth brand experiments, or a public inbox.

### REQ-GC-005 — Free starter versus paid lessons

- **Status:** `PARTIAL`
- **Priority:** P1
- **Statement:** A free starter lesson and the games showcase shall stay usable without payment. Paid depth stays behind membership.
- **Rationale:** The offer is a free start plus a cheap membership, not a hard paywall on first paint.
- **Acceptance:**
  - [x] `/` is landing plus free games
  - [ ] Entitlement checks not re-verified in this audit
- **Evidence:** README route table.
- **Stop rule:** Do not paywall `/` or `/games` without a new requirement.

### REQ-GC-006 — Deploy and secrets

- **Status:** `DONE`
- **Priority:** P0
- **Statement:** Production shall deploy on Vercel from this repo. Secrets (`DATABASE_URL`, `BETTER_AUTH_SECRET`) stay in the host environment. The Supabase transaction pooler (port 6543) is the serverless database URL.
- **Rationale:** A second host splits production. Secrets in git are an incident.
- **Acceptance:**
  - [x] README Deploy section names Vercel
  - [x] `.env.example` exists and is the only env file that belongs in git
  - [ ] Confirm no `.env.local` is tracked
- **Evidence:** README.md Deploy; `.env.example`.
- **Stop rule:** Do not add Netlify, a Dockerfile platform, or commit real secrets.

### REQ-GC-007 — Open pull request stays open

- **Status:** `OPEN`
- **Priority:** P1
- **Statement:** PR #3 (`staging/play-meadow-10x` → `main`, title 'Staging: Play Meadow (do not merge yet)') shall not be merged until the author removes the hold.
- **Rationale:** The PR title is an explicit hold. github-ops forbids merging to the default branch without approval.
- **Acceptance:**
  - [x] PR #3 is open and draft
  - [ ] Hold lifted by the author
- **Evidence:** https://github.com/Souravsuvro/genz-coders/pull/3
- **Stop rule:** Do not merge PR #3. Do not 'finish' the meadow by rewriting `main` from that branch.

### REQ-GC-008 — Content safety and brand

- **Status:** `PARTIAL`
- **Priority:** P0
- **Statement:** Copy, art, and sound shall stay appropriate for ages 6–12. No violence, no romance, no ads networks, no third-party trackers beyond what is already shipped.
- **Rationale:** This is a children's product.
- **Acceptance:**
  - [ ] Brand and lesson copy not re-reviewed in this audit
- **Evidence:** Product description.
- **Stop rule:** Do not add AdSense, chat widgets, or external embeds that a child can wander into.

## Toolchain — what is allowed to touch this repository

These tools are connected to the owner. They are not all in scope here.

| Tool | Rule for this repo |
|---|---|
| GitHub (`github-ops`) | Source of truth. Read this register before editing. Do not merge to the default branch, force-push, delete branches, or close issues without an explicit instruction. |
| Python PEP 8 reviewer | Does not apply. Do not reformat this repo with PEP 8 or Black. |
| Vercel | In use (`vercel.json` or a known production URL). Do not add a second host. |
| Netlify | Not evidenced. Do not add Netlify beside an existing host. |
| Figma | Design reference only if a file URL is already in the repo. Do not redesign the UI from a blank file. |
| HyperFrames by HeyGen | Video only if a requirement ID in this register asks for video. |
| Metricool, Canva, Gamma | Marketing side-tools. Do not import their exports as application source, and do not put client tokens in git. |
| Whop | Not a payment rail unless a requirement names Whop. |
| ClickUp, Excalidraw, Google Drive | Notes, diagrams, and assets. They do not override this register. Do not dump Drive folders into the repo. |
| Wix | Only if this register or `wix.config.json` / `wix-blocks/` says this is a Wix app. |

If a tool is not named by a requirement, leave it alone.

## Verification note

This audit did not install dependencies, run test suites, or click through production. `DONE` means the repository already documents or contains the artifact. `PARTIAL` means the contract is written and the behavior was not re-executed. Re-check before telling a client the feature is finished.
