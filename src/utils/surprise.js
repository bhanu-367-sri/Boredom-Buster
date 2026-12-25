import { STORIES } from '../data/stories';
import { GAMES } from '../data/games';
import { PUZZLES } from '../data/puzzles';

/**
 * Picks a random playable experience across all 4 Boredom Buster modules:
 * Stories, Mini Games, Puzzles, or Sudoku.
 */
export function getRandomSurpriseRoute() {
  const pool = [
    ...STORIES.map((s) => `/stories/${s.id}`),
    ...GAMES.map((g) => `/games?play=${g.id}`),
    ...PUZZLES.map((p) => `/puzzles?solve=${p.id}`),
    '/sudoku?level=easy',
    '/sudoku?level=medium',
    '/sudoku?level=hard',
    '/sudoku?level=daily',
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}
