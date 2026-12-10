# Story Studio v1 Implementation Plan

**Goal:** Give children a friendly first space to create, run, and keep an original mini story using visual coding blocks.

**Architecture:** Add a client-side `/studio` route backed by a versioned, validated localStorage project model. Children choose a built-in character and backdrop, arrange a short sequence of actions, play it on an animated stage, and save the story on the current device. No name, public sharing, account requirement, or child-generated content leaves the browser.

**Tech Stack:** Next.js App Router, React client components, TypeScript, existing CSS variables and localStorage patterns.

## Scope

- One current story, with an editable title, four built-in characters, and three built-in backdrops.
- A bounded script palette for walking, jumping, spinning, speaking, and glowing; children can reorder and remove blocks.
- Sequential playback with current-step feedback, reduced-motion support, and a restart/reset path.
- Explicit local save and load behavior, with clear status and storage failure feedback.
- Add the studio to navigation, the games list, the home page, and both roadmap views.
- Keep the project private and local. Multiple projects, uploads, cloud sync, and public sharing stay future work.

## Implementation tasks

1. Add a versioned story model, safe localStorage read/write, defaults, and bounds.
2. Build the accessible, responsive stage, block editor, script controls, playback, save/load, and empty/error states.
3. Add the studio to discovery surfaces and update the roadmap to describe the shipped first step accurately.

## Verification

- `npm run typecheck`
- `BETTER_AUTH_SECRET='<local build value>' npm run build`
- Browser flow: choose a character and backdrop, add/reorder/edit blocks, run/restart, save, reload, and confirm the story restores.
- Keyboard and narrow viewport checks; verify reduced-motion behavior and visible storage status.
