# [DISCOVERED] GENZ CODERS product discovery

## User and problem
Target learners are children ages 6–12; parents supervise and may pay. The current experience offers block-based sequencing and three short games. The stated vision adds creative games, age-based lessons with videos, assets, free and paid PDF books, and broader competitive features.

## Business context observed
The site has a BDT 499/month Club proposition and manually submitted payment receipts. The receipt and membership expiry are validated from localStorage, so paid gating is not secure or account-portable. The README describes browser-local progress. No analytics or success metrics were found in the initial scan.

## Discovery-backed observations
- Current core: 16 missions and 3 games exist.
- Missing from routes/code scan: curated videos, downloadable learning library, creative project editor, asset management.
- The user requests a broad platform outcome rather than a single feature. Delivering all areas together would be a multi-phase product program.

## Candidate first slices (not approved)
A. Age-banded video and printable resource library. Small, additive, can start with third-party materials that explicitly permit free access; secure paid downloads require a later server-verified membership flow and rights-cleared content.
B. Creative coding studio with sprite/backdrop assets. Higher engagement and differentiation, but materially larger editor/runtime scope.
C. Learner dashboard and mission progression improvements. Builds on existing curriculum and local progress, but does not address video/resources or creative creation.

Recommendation for discussion: A as a limited first release, then sequence B and cloud-backed progression after user validation. Success could be measured by resource starts/downloads and lesson completion, but analytics and privacy requirements need explicit design.

## Open decisions
- Which first slice should be designed and built?
- Should the platform remain browser-local initially, or should child progress sync to parent-managed accounts?
- For paid books, is there a rights-cleared catalog/content source, and should purchases be handled by a payment provider or the existing manual workflow?

This discovery note predates the user's approval. Phase 1 requirements are approved in `.10x/decisions/product-manager/learning-hub.md` and specified in `.10x/specs/2026-12-09-phase1-learning-hub.md`.
