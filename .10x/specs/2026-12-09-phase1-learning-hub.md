# GENZ CODERS Phase 1 — Age-based learning hub

**Status:** Approved by user 2026-12-09.  
**Audience:** Learners ages 6–12 and supervising parents.  
**Product outcome:** Make it easy for a learner to find an age-appropriate coding lesson, see a short related tutorial, then make/run a tiny program.

## Product context

GENZ CODERS already has 16 block-based missions, three short games and browser-local stars/progress. The approved roadmap adds a guided age-based pathway, curated video and printable content, a creative coding experience, then account-backed progress and secure Club access in later phases.

The market pattern supports moving from guided fundamentals to creative projects: Scratch offers stories, games and animations; Code.org presents elementary learning by age with videos and block-based project tools; Raspberry Pi Code Club groups creative projects into paths. Phase 1 adapts this pattern to the existing product rather than replacing its working lesson simulator.

## Phase 1 requirements

### Age-based lessons

- Add an accessible filter for the existing lesson age bands: 6–8, 8–10, 10–12, and all ages.
- The filter affects mission discovery only; it does not change lesson content, progress IDs or access rules.
- Keep free/Club labels accurate and preserve existing completion/progress display.

### Video and printable resources

- Add a `/resources` page linked from the main navigation and learner home.
- Curate short Scratch Team tutorial videos and official, free printable activities from Code.org/Scratch.
- Show age range, duration where known, publisher, and direct source link.
- Allow videos to be watched on the page through a privacy-enhanced YouTube embed, with autoplay disabled. Include a direct watch link and an adult-supervision note because the provider controls recommendations and surrounding content.
- Do not rehost third-party media. Attribute each resource and describe license/access accurately.
- Include concise explanatory copy and clear next steps to a related GENZ mission or creative challenge.

### Creative coding challenge

- Add one self-contained challenge route available to all learners.
- Let learners choose a character, build an ordered sequence of actions (for example, hop, spin, glow and wave), reorder/remove actions, and run/reset the sequence with visible feedback.
- Use block-like controls and simple language; support keyboard operation and reduced motion.
- Keep state in memory for the session; no account is required and no child name/identity is collected.

### Navigation

- Add direct main-navigation links to Resources and the creative challenge.
- Keep existing routes and gameplay reachable.

## Non-functional requirements

- Follow current Next.js App Router, strict TypeScript and CSS design tokens.
- Mobile-first, accessible labels/focus states, readable contrast and reduced-motion behavior.
- No new third-party runtime dependency, database migration, analytics SDK or authentication requirement.
- Gracefully handle a blocked/unavailable embed by leaving the direct video source link usable.

## Success criteria

1. Learner can choose a band, see the mission list update, open a mission and retain existing completion flow.
2. Learner can play a curated video inline or use its direct watch link; no video autoplays.
3. Parent can identify the publisher and age range for each external resource.
4. Learner can choose a character, compose an action sequence, reorder/remove steps, run and reset it.
5. No server persistence or child-identifiable tracking is added in Phase 1.

## Out of scope

- Paid subscriber books, payment provider integration, member entitlement tables or protected downloads.
- Cloud progress, child accounts, teacher accounts, public remixing/sharing, chat, leaderboards or user-generated uploads.
- A full Scratch-style block editor, free-draw canvas, or an open-ended game engine.

## Technical approach

Use a typed static resource catalog in `src/lib/resources.ts`; add `/resources`; enhance `/learn` mission selection; add `/games/creature-lab`; extend `Shell` and the games catalog. Existing localStorage progress remains the source of truth for current progress. These decisions are recorded in `.10x/decisions/architect/learning-hub.md`.

## External reference set

- Scratch official overview and audience: https://scratch.mit.edu/help/about
- Code.org elementary courses, videos and block-based project tools: https://code.org/en-US/students/elementary
- Raspberry Pi Code Club project paths: https://projects.raspberrypi.org/en/coderdojo
- Scratch Team tutorial: https://www.youtube.com/watch?v=9jTPZfhuVro
- Scratch sprite tutorial: https://www.youtube.com/watch?v=9C_wblf4FIE
- Code.org unplugged activity packet: https://code.org/files/Hour-of-Code-Unplugged-Activities.pdf
- Scratch sprite creation guide (CC BY-SA 4.0): https://resources.scratch.mit.edu/www/guides/en/ScratchLearningResource_CreateOriginalSprite.pdf

## Open future-phase decisions

- Parent-managed cloud progress and its privacy/retention model.
- Payment and server-verified subscription entitlement source for paid resources.
- Catalog of original or licensed paid books/assets and file delivery controls.
- Bangla localization scope and educator workflow.
