# Boredom Buster

Instant cure for boring days — a cheerful **React + Vite + Tailwind CSS** web app featuring **Stories**, **Mini Games**, **Brain Puzzles & Riddles**, and **Classic Sudoku**.

## Features

- **Home (`/`)**: Responsive 2x2 pastel hub cards with custom SVG illustrations, sticky rainbow-bordered Navbar (`Home`, `About Us`, cross-module live search, **Surprise Me!** launcher, and Profile icon).
- **Stories (`/stories`)**: **60 short, simple-English stories** (10 per genre across `Fun`, `Comedy`, `Adventure`, `Moral`, `Fantasy`, and `Mystery`), illustrated SVG covers, sorting, and a cozy Story Reader (`/stories/:storyId`) with `A−` / `A` / `A+` font-size controls.
- **Mini Games (`/games`)**: 6 playable games in a single clean grid with local best scores (`localStorage`):
  - **Whack-a-Mole** (30s timer, popping moles, live score)
  - **2048** (arrow keys, swipe gestures, & on-screen directional buttons)
  - **Dino Jump** (HTML5 Canvas endless jump runner)
  - **Simon Says** (flashing pastel color sequence memory game)
  - **Rock, Paper, Scissors** (quick rounds vs computer with scoreboard)
  - **Reaction Speed Test** (millisecond reflex timer)
- **Puzzles (`/puzzles`)**: 6 interactive solvers shown in one grid:
  - **Daily Riddles** (10 riddles, hints, reveal, points)
  - **Jigsaw Puzzles** (3x3 swappable scenes with Peek preview)
  - **Word Search** (drag or two-tap selection across 2 grids)
  - **Logic Grid Puzzles** (clue-based deduction matrices)
  - **Maze Escape** (keyboard, click, & D-pad navigation)
  - **Matchstick Teasers** (move 1 matchstick to fix the equation)
- **Sudoku (`/sudoku`)**: Easy (32–38 clues), Medium (26–31 clues), and Hard (18–24 clues) plus `Daily Sudoku`, `Time Attack` (5:00 countdown), and `Sudoku Trophy Cup` stats. Includes 1–9 number pad, **Auto-Check Mistakes**, **Notes/Pencil mode**, **Unlimited Undo**, **Smart Hints**, and live timer.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
