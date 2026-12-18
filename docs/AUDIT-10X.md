# Staging audit — Play Meadow (not on main)

Compared with Scratch, Code.org, and Tynker, the live product still reads as a worksheet: grid missions, eight mini-games, no story world, no unlock chain, and a home headline that says "learn to code."

This branch does **not** merge to `main`. It adds:

- `/play` Play Meadow: 3 story packs (9 tales), 6 unlockable snack levels, help-a-pal quests, meadow paint pad
- Home and nav lead with play, not a lesson
- Clears saved locally (`genz-play-meadow-v1`) so parent cloud progress is unchanged

Still missing versus those platforms (do not ship until you say so):

- Remixable projects and a kid-safe gallery
- Real block workspace beyond the grid runner
- Adaptive hints and a grounded AI coach
- Parent weekly report
- Shared sprite costumes (must stay original — no borrowed characters)

Promote this branch only after you have tried `/play` on the preview and it feels like play, not homework.
