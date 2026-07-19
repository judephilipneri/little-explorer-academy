# Little Explorer Academy V2

A story-driven, interactive educational game for a four-year-old.

## Major features

- Animated Rainbow Island adventure map
- Narrated guide character
- Six unlockable worlds
- Guided daily four-part adventure
- More than 20 interactive learning and creative activities
- Counting, number comparison and patterns
- Letter recognition, beginning sounds, tracing and word building
- Shapes, colours, sequencing and sorting
- Animals and habitats
- Dinosaur learning games
- Memory matching and rhythm imitation
- Playable music keyboard
- Pixel-art creative studio
- Movement breaks
- Immediate feedback and spoken instructions
- Stars, world progress and unlockable treasures
- Parent settings and progress overview
- Offline Progressive Web App support

## GitHub Pages deployment

1. Create or open a public GitHub repository, such as `little-explorer-academy`.
2. Upload every file from this folder to the repository root.
3. Open Settings → Pages.
4. Choose Deploy from a branch.
5. Choose `main` and `/(root)`, then Save.
6. Wait for GitHub Pages to publish.
7. Open the URL in Safari on the iPad.
8. Tap Share → Add to Home Screen.

## Updating an existing repository

Delete or replace the old `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, and `icon.svg` with the V2 files.

Because the service worker caches files, after publishing V2:
- close the old app,
- reopen the website in Safari,
- refresh it once,
- then reopen the Home Screen app.

Progress is stored locally in Safari.
