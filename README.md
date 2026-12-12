# Yeti Lunch Rush

A tiny browser arcade game: you're the yeti. Eat as many skiers as you can before Animal Control nets you.

Play: https://yetilunch.bcwilson.com

- Arrow keys / WASD, or press and drag on the slope
- Lure the snowmobiles into trees and rocks; ramps launch you out of reach

## Development

The whole game is `public/index.html` (no build step). Open it in a browser.

`node scripts/check.mjs` runs the same check as CI.

## CI/CD

GitHub Actions (`.github/workflows/deploy.yml`) runs the check on every push and PR, and deploys `public/` to GitHub Pages on pushes to `main`.
