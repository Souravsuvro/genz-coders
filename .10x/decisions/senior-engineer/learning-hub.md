# Phase 1 implementation decisions

**Status:** Implemented, source reviewed 2026-12-09.

- Age bands are derived from each existing mission's displayed range, so the filter does not duplicate curriculum metadata.
- Video embeds use `youtube-nocookie.com`, lazy loading, a descriptive title, no autoplay, and a direct source link.
- Resource metadata is explicit and auditable: publisher, age range, type, attribution, access and source URL.
- The dance builder uses a bounded four-action vocabulary and React state rather than executable user-authored code.
- The run loop cancels on reset/unmount and follows the learner's reduced-motion preference.
- No automated test/typecheck was run; verification was not requested.
