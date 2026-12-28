const STORAGE_KEY = 'boredom-buster-high-scores-v2';

const DEFAULT_SCORES = {
  'whack-a-mole': 0,
  '2048': 0,
  'endless-jump': 0,
  'simon-says': 0,
  rps: 0, // total wins
  'reaction-test': null, // lowest ms is best
};

export function loadHighScores() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SCORES };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_SCORES, ...parsed };
  } catch {
    return { ...DEFAULT_SCORES };
  }
}

export function saveHighScore(gameId, value, mode = 'max') {
  const current = loadHighScores();
  const prev = current[gameId];
  let updated = false;

  if (mode === 'min') {
    if (prev === null || prev === undefined || value < prev) {
      current[gameId] = value;
      updated = true;
    }
  } else if (mode === 'increment') {
    current[gameId] = (prev || 0) + value;
    updated = true;
  } else {
    if (value > (prev || 0)) {
      current[gameId] = value;
      updated = true;
    }
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage errors in restricted contexts
  }

  return { scores: current, isNewBest: updated };
}
