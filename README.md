# Boredom Buster

Instant cure for boring days — a cheerful **React + Vite + Tailwind CSS** web app featuring **Stories**, **Mini Games**, **Brain Puzzles & Riddles**, and **Classic Sudoku**.

## Features

- **Home (`/`)**: Responsive 2x2 pastel hub cards with custom SVG illustrations, sticky rainbow-bordered Navbar, cross-module live search, and global **Surprise Me!** launcher.
- **Stories (`/stories`)**: 24 original short stories across 6 genres (`Fun`, `Comedy`, `Adventure`, `Moral`, `Fantasy`, `Mystery`), illustrated SVG covers, sorting, and a cozy Story Reader (`/stories/:storyId`) with `A−` / `A` / `A+` font-size controls.
- **Mini Games (`/games`)**: 6 playable games with category filters and local `High Scores` (`localStorage`):
  - **Snake Game** (HTML5 Canvas, keyboard + mobile D-pad)
  - **Paint a Picture** (color palette, brush sizes, eraser, undo, PNG download)
  - **Combine the Dots** (3 interactive SVG dot-to-dot drawings)
  - **Brick Buster** (pastel arcade Breakout)
  - **Memory Match** (4x4 animal pairs)
  - **Tic-Tac-Toe** (2 Players & vs Bot)
- **Puzzles (`/puzzles`)**: 6 interactive solvers with category filters:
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
