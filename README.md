# Baby Reveal Memory Game (Vite + React)

A simple, sweet memory game your in‑laws can play. When they win, a confetti celebration pops and your custom message reveals the baby's gender.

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
# Example: Girl
VITE_REVEAL_HEADLINE="It's a Girl!"
VITE_REVEAL_SUBTEXT="Baby arriving Spring 2026 💕"
VITE_REVEAL_COLOR="#ff69b4"

# Example: Boy
# VITE_REVEAL_HEADLINE="It's a Boy!"
# VITE_REVEAL_SUBTEXT="Baby arriving Spring 2026 💙"
# VITE_REVEAL_COLOR="#60a5fa"
```

> The app will automatically tint confetti pink if the headline contains **"Girl"** and blue if it contains **"Boy"**. Otherwise it uses `VITE_REVEAL_COLOR` (default violet).

## How to play

- Click or use the keyboard to flip cards and find all pairs.
- Moves and time are shown below the board.
- When all pairs are matched, your reveal message appears with confetti.
- Press **R** to restart, or use the **Restart** button. You can also change **Difficulty** before a round.

## Accessible by design

- Full keyboard support (Tab + Enter/Space).
- High‑contrast theme and large touch targets.
- Respects **“Reduce motion”** OS setting (disables confetti).

## Customize further (optional)

- Edit `src/styles.css` for colors/spacing.
- Change the emoji set in `src/game/MemoryGame.jsx` (`BASE_EMOJIS`).
- Update the title text in `src/App.jsx`.

## Build for sharing (optional)

```bash
npm run build
npm run preview
```

Then deploy the `dist/` folder to any static host.
