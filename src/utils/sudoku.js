// Valid canonical 9x9 Sudoku solution grid
const BASE_SOLUTION = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9],
];

// Simple deterministic PRNG for Daily Sudoku
function createSeededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function shuffle(arr, rand) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateSudoku(difficulty = 'easy', seed = null) {
  const rand = seed !== null ? createSeededRandom(seed) : Math.random;

  // Permute digits 1..9
  const digitMap = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rand);
  // Permute rows within bands and band order
  const bands = shuffle([0, 1, 2], rand);
  const rowOrder = bands.flatMap((b) =>
    shuffle([0, 1, 2], rand).map((r) => b * 3 + r)
  );
  // Permute cols within stacks and stack order
  const stacks = shuffle([0, 1, 2], rand);
  const colOrder = stacks.flatMap((st) =>
    shuffle([0, 1, 2], rand).map((c) => st * 3 + c)
  );

  const solution = rowOrder.map((r) =>
    colOrder.map((c) => digitMap[BASE_SOLUTION[r][c] - 1])
  );

  // Target clues within prompt ranges:
  // Easy: 32–38 clues, Medium: 26–31 clues, Hard: 18–24 clues
  const targetClues =
    difficulty === 'easy'
      ? 35
      : difficulty === 'medium'
        ? 29
        : difficulty === 'hard'
          ? 22
          : 33; // daily / time attack

  const positions = shuffle(
    Array.from({ length: 81 }, (_, idx) => idx),
    rand
  );
  const clueSet = new Set(positions.slice(0, targetClues));

  const initial = solution.map((row, r) =>
    row.map((val, c) => (clueSet.has(r * 9 + c) ? val : 0))
  );

  return {
    initial,
    solution,
    cluesCount: targetClues,
    difficulty,
  };
}

export function getTodaySeed() {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const SUDOKU_LEVELS = [
  {
    id: 'easy',
    title: 'Easy Sudoku',
    badge: 'Easy • Beginners',
    cluesLabel: '32 - 38 Clues • Great for warming up!',
    description: 'Relaxing logic puzzles with plenty of starting numbers. Perfect for beginners!',
    buttonLabel: 'Play Easy',
    bgClass: 'bg-[#EBFBF9]',
    borderClass: 'border-[#A8E2DA]',
    badgeClass: 'bg-[#CBEFE9] text-[#146D64] border-[#8DD3C9]',
    cluesPillClass: 'bg-[#D3F3EE] text-[#156C63]',
    btnClass: 'bg-[#3FBCAE] hover:bg-[#31A99C] text-white',
    shadowClass: 'shadow-[0_10px_24px_-10px_rgba(63,188,174,0.28)]',
    accentHex: '#3FBCAE',
    sampleGrid: [
      [0, 0, 0, 5, 0, 7, 0, 0, 0],
      [0, 0, 5, 0, 3, 0, 0, 2, 0],
      [0, 6, 0, 1, 0, 3, 0, 0, 0],
      [8, 0, 0, 0, 0, 0, 0, 0, 5],
      [0, 5, 0, 0, 0, 0, 0, 4, 0],
      [4, 0, 0, 0, 0, 0, 0, 0, 8],
      [0, 0, 0, 3, 0, 2, 0, 7, 0],
      [0, 7, 0, 0, 3, 0, 8, 0, 0],
      [0, 0, 0, 5, 0, 7, 0, 0, 0],
    ],
  },
  {
    id: 'medium',
    title: 'Medium Sudoku',
    badge: 'Medium • Balanced • Popular',
    cluesLabel: '26 - 31 Clues • Balanced challenge',
    description: 'A moderate test of logic and deduction for everyday solvers.',
    buttonLabel: 'Play Medium',
    bgClass: 'bg-[#FFF9E4]',
    borderClass: 'border-[#F2CC66]',
    badgeClass: 'bg-[#FCECB4] text-[#8A5B05] border-[#EAC663]',
    cluesPillClass: 'bg-[#FDF0BD] text-[#8A5D05]',
    btnClass: 'bg-[#FFC84A] hover:bg-[#F5B92F] text-[#1E1B3A]',
    shadowClass: 'shadow-[0_0_0_3px_rgba(255,200,74,0.22),0_12px_28px_-10px_rgba(240,182,52,0.36)]',
    accentHex: '#F0B634',
    popular: true,
    sampleGrid: [
      [0, 0, 4, 0, 0, 8, 0, 0, 0],
      [0, 0, 0, 0, 8, 0, 0, 7, 0],
      [8, 0, 9, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 2, 0, 5, 0, 0, 0],
      [0, 6, 0, 0, 5, 0, 0, 4, 0],
      [0, 0, 3, 1, 0, 7, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 1, 0, 3],
      [0, 3, 0, 0, 8, 0, 0, 0, 0],
      [0, 0, 0, 3, 0, 7, 0, 0, 0],
    ],
  },
  {
    id: 'hard',
    title: 'Hard Sudoku',
    badge: 'Hard • Advanced',
    cluesLabel: '18 - 24 Clues • Deep deduction',
    description: 'Intense logic puzzles with minimal clues. For seasoned Sudoku masters!',
    buttonLabel: 'Play Hard',
    bgClass: 'bg-[#FFF1EC]',
    borderClass: 'border-[#F5BBA5]',
    badgeClass: 'bg-[#FDDAD0] text-[#B34227] border-[#F0AB96]',
    cluesPillClass: 'bg-[#FCE1D6] text-[#A93E23]',
    btnClass: 'bg-[#F8876C] hover:bg-[#EB7356] text-white',
    shadowClass: 'shadow-[0_10px_24px_-10px_rgba(245,130,98,0.28)]',
    accentHex: '#F8876C',
    sampleGrid: [
      [0, 0, 4, 0, 0, 5, 0, 0, 0],
      [0, 2, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 2, 0, 0, 9, 0],
      [0, 0, 0, 1, 0, 5, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 3, 0, 7, 0, 0, 0, 0],
      [5, 0, 0, 4, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 8, 0, 0],
      [0, 0, 3, 0, 0, 0, 0, 0, 0],
    ],
  },
];

const SUDOKU_STATS_KEY = 'boredom-buster-sudoku-stats-v1';

export function loadSudokuStats() {
  try {
    const raw = window.localStorage.getItem(SUDOKU_STATS_KEY);
    if (!raw) {
      return {
        easy: { solved: 0, bestTime: null },
        medium: { solved: 0, bestTime: null },
        hard: { solved: 0, bestTime: null },
        daily: { solved: 0, bestTime: null },
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      easy: { solved: 0, bestTime: null },
      medium: { solved: 0, bestTime: null },
      hard: { solved: 0, bestTime: null },
      daily: { solved: 0, bestTime: null },
    };
  }
}

export function recordSudokuWin(modeKey, elapsedSeconds) {
  const stats = loadSudokuStats();
  const key = stats[modeKey] ? modeKey : 'easy';
  stats[key].solved = (stats[key].solved || 0) + 1;
  if (stats[key].bestTime === null || elapsedSeconds < stats[key].bestTime) {
    stats[key].bestTime = elapsedSeconds;
  }
  try {
    window.localStorage.setItem(SUDOKU_STATS_KEY, JSON.stringify(stats));
  } catch {
    // ignore storage errors
  }
  return stats;
}
