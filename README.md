# Memory Game (Vite + React)

A simple, sweet memory game your friends and family can play. When they win, a confetti celebration pops and your custom message reveals a surprise.

## Quick start

1. **Unzip** this folder.
2. In the project directory, run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the printed local URL in your browser (usually `http://localhost:5173`).

> Requires Node.js 18+.

## Set your reveal message (no code changes needed)

Create a file named **`.env.local`** in the project root with your custom text/colors. Examples:

```env
# Example
VITE_REVEAL_HEADLINE="Surprise!"
VITE_REVEAL_SUBTEXT="Finish the game to reveal it 🎉"
VITE_REVEAL_COLOR="#7c3aed"  # accent color for confetti and UI
```

> The app uses `VITE_REVEAL_COLOR` (default violet) for the celebration accent.

## How to play

- Click or use the keyboard to flip cards and find all pairs.
- Moves and time are shown below the board.
- When all pairs are matched, your reveal message appears with confetti.
- Press **R** to restart, or use the **Restart** button.

## Accessible by design

- Full keyboard support (Tab + Enter/Space).
- High‑contrast theme and large touch targets.
- Respects **“Reduce motion”** OS setting (disables confetti).

## Customize further (optional)

- Edit `src/styles.css` for colors/spacing.
- Change the emoji set in `src/game/MemoryGame.jsx` (`BASE_EMOJIS`).
- Update the title text in `src/App.jsx`.

## Light/Dark theme

- Click the “Theme: …” button in the header to toggle light/dark.
- The app remembers your preference and follows your OS default on first visit.

## Build for sharing (optional)

```bash
npm run build
npm run preview
```

Then deploy the `dist/` folder to any static host.

## Deploy to GitHub Pages

- The project is preconfigured for Pages:
  - `vite.config.js` sets `base: '/memory-game/'`.
  - Workflow at `.github/workflows/deploy.yml` builds and deploys.
- Steps to publish:
  - Push changes to `main` (or `master`).
  - In GitHub, open Settings → Pages and ensure Source is “GitHub Actions”.
  - The “Deploy to GitHub Pages” workflow will run and publish the site.
- Your site URL:
  - `https://surferjohnny69.github.io/memory-game/`
  - If you fork/rename the repo, update `vite.config.js` to match the new repo name.
