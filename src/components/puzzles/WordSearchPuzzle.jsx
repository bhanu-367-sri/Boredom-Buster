import React, { useState, useMemo } from 'react';
import { RotateCcw, Sparkles, Check } from 'lucide-react';

const WORD_SETS = [
  {
    id: 'brain',
    title: 'Brain Boost',
    grid: [
      ['B', 'R', 'A', 'I', 'N', 'Q', 'P', 'T'],
      ['P', 'U', 'Z', 'Z', 'L', 'E', 'M', 'S'],
      ['K', 'R', 'I', 'D', 'D', 'L', 'E', 'M'],
      ['F', 'U', 'N', 'V', 'L', 'O', 'G', 'I'],
      ['Q', 'U', 'E', 'S', 'T', 'K', 'L', 'L'],
      ['C', 'L', 'U', 'E', 'R', 'M', 'A', 'E'],
      ['W', 'M', 'A', 'G', 'I', 'C', 'W', 'Z'],
      ['D', 'R', 'E', 'A', 'M', 'S', 'Y', 'X'],
    ],
    words: [
      { word: 'BRAIN', color: '#BFE4FF' },
      { word: 'PUZZLE', color: '#FFE694' },
      { word: 'RIDDLE', color: '#E2D4FC' },
      { word: 'QUEST', color: '#C4F0DC' },
      { word: 'MAGIC', color: '#FFC9D9' },
      { word: 'SMILE', color: '#FFD7B8' },
    ],
  },
  {
    id: 'cozy',
    title: 'Cozy Tales',
    grid: [
      ['S', 'T', 'O', 'R', 'Y', 'K', 'B', 'M'],
      ['C', 'F', 'O', 'X', 'T', 'N', 'O', 'A'],
      ['L', 'A', 'G', 'E', 'M', 'S', 'O', 'P'],
      ['O', 'K', 'I', 'T', 'E', 'L', 'K', 'A'],
      ['U', 'M', 'O', 'O', 'N', 'Q', 'P', 'R'],
      ['D', 'S', 'T', 'A', 'R', 'W', 'C', 'K'],
      ['W', 'I', 'S', 'H', 'D', 'Z', 'V', 'J'],
      ['C', 'A', 'V', 'E', 'G', 'Y', 'T', 'R'],
    ],
    words: [
      { word: 'STORY', color: '#FFD7B8' },
      { word: 'CLOUD', color: '#BFE4FF' },
      { word: 'KITE', color: '#FFC9D9' },
      { word: 'MOON', color: '#E2D4FC' },
      { word: 'STAR', color: '#FFE694' },
      { word: 'BOOK', color: '#C4F0DC' },
    ],
  },
];

function getLineCells(start, end) {
  if (!start || !end) return [];
  const dr = end.r - start.r;
  const dc = end.c - start.c;
  const steps = Math.max(Math.abs(dr), Math.abs(dc));
  if (steps === 0) return [start];
  // Restrict to straight horizontal, vertical, or diagonal lines
  if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return [];
  const sr = dr === 0 ? 0 : dr / Math.abs(dr);
  const sc = dc === 0 ? 0 : dc / Math.abs(dc);
  const cells = [];
  for (let i = 0; i <= steps; i++) {
    cells.push({ r: start.r + i * sr, c: start.c + i * sc });
  }
  return cells;
}

export default function WordSearchPuzzle() {
  const [setIdx, setSetIdx] = useState(0);
  const [found, setFound] = useState({}); // { [word]: { color, keys: Set<string> } }
  const [startCell, setStartCell] = useState(null);
  const [hoverCell, setHoverCell] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const puzzle = WORD_SETS[setIdx];
  const activeCells = useMemo(
    () => getLineCells(startCell, hoverCell),
    [startCell, hoverCell]
  );

  const activeKeys = useMemo(
    () => new Set(activeCells.map((c) => `${c.r}-${c.c}`)),
    [activeCells]
  );

  function evaluateSelection(cells) {
    if (cells.length < 2) return false;
    const forward = cells.map((c) => puzzle.grid[c.r][c.c]).join('');
    const backward = forward.split('').reverse().join('');
    const match = puzzle.words.find(
      (item) =>
        !found[item.word] && (item.word === forward || item.word === backward)
    );
    if (match) {
      setFound((prev) => ({
        ...prev,
        [match.word]: {
          color: match.color,
          keys: new Set(cells.map((c) => `${c.r}-${c.c}`)),
        },
      }));
      return true;
    }
    return false;
  }

  function handleCellPointerDown(r, c) {
    // Support both click-drag and two-tap selection
    if (startCell && !isDragging && (startCell.r !== r || startCell.c !== c)) {
      const cells = getLineCells(startCell, { r, c });
      if (evaluateSelection(cells)) {
        setStartCell(null);
        setHoverCell(null);
        return;
      }
    }
    setStartCell({ r, c });
    setHoverCell({ r, c });
    setIsDragging(true);
  }

  function handleCellPointerEnter(r, c) {
    if (!isDragging || !startCell) return;
    setHoverCell({ r, c });
  }

  function handlePointerUp() {
    if (!isDragging) return;
    setIsDragging(false);
    const cells = getLineCells(startCell, hoverCell);
    if (cells.length > 1) {
      evaluateSelection(cells);
      setStartCell(null);
      setHoverCell(null);
    }
  }

  function handleSwitchSet(idx) {
    setSetIdx(idx);
    setFound({});
    setStartCell(null);
    setHoverCell(null);
    setIsDragging(false);
  }

  function getCellBg(r, c) {
    const key = `${r}-${c}`;
    if (activeKeys.has(key)) return '#FFE07D';
    for (const entry of Object.values(found)) {
      if (entry.keys.has(key)) return entry.color;
    }
    return '#FFFFFF';
  }

  const foundCount = Object.keys(found).length;
  const isComplete = foundCount === puzzle.words.length;

  return (
    <div className="flex flex-col items-center gap-4" onPointerUp={handlePointerUp}>
      {/* Controls */}
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {WORD_SETS.map((ws, idx) => (
            <button
              key={ws.id}
              type="button"
              onClick={() => handleSwitchSet(idx)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                idx === setIdx
                  ? 'border-[#E6AF24] bg-[#FFF7D6] text-[#8A5C04]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {ws.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#E9FBF2] px-3 py-1.5 text-xs font-extrabold text-[#18764C]">
            Found: {foundCount}/{puzzle.words.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setFound({});
              setStartCell(null);
              setHoverCell(null);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Hint */}
      <p className="text-center text-xs font-semibold text-[#6E6890]">
        Drag across letters (or tap the first &amp; last letter) to highlight each word.
      </p>

      {/* Word Grid */}
      <div
        className="grid w-full max-w-[390px] touch-none select-none grid-cols-8 gap-1 rounded-2xl border-2 border-[#C8DCE0] bg-[#EAF8FA] p-2.5 shadow-inner"
        aria-label="Word search letter grid"
      >
        {puzzle.grid.map((row, r) =>
          row.map((letter, c) => {
            const key = `${r}-${c}`;
            const isHighlighted = activeKeys.has(key);
            return (
              <button
                key={key}
                type="button"
                onPointerDown={() => handleCellPointerDown(r, c)}
                onPointerEnter={() => handleCellPointerEnter(r, c)}
                aria-label={`${letter} row ${r + 1} col ${c + 1}`}
                className={`flex aspect-square cursor-pointer items-center justify-center rounded-lg border text-sm font-extrabold transition-colors sm:text-base ${
                  isHighlighted ? 'border-[#E6AF24] text-[#1E1B3A]' : 'border-[#E3E7EE] text-[#1E1B3A]'
                }`}
                style={{ backgroundColor: getCellBg(r, c) }}
              >
                {letter}
              </button>
            );
          })
        )}
      </div>

      {/* Word Bank */}
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-center gap-2">
        {puzzle.words.map((item) => {
          const isFound = Boolean(found[item.word]);
          return (
            <span
              key={item.word}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-extrabold tracking-wide transition-all ${
                isFound
                  ? 'border-[#54BF6A] line-through opacity-75'
                  : 'border-[#DFDBE9] bg-white text-[#1E1B3A]'
              }`}
              style={isFound ? { backgroundColor: item.color } : undefined}
            >
              {isFound && <Check className="h-3 w-3" />}
              {item.word}
            </span>
          );
        })}
      </div>

      {isComplete && (
        <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B4E7BA] bg-[#ECFBED] px-4 py-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1E1B3A]">
            <Sparkles className="h-4 w-4 text-[#54BF6A]" />
            You found every word!
          </p>
          <button
            type="button"
            onClick={() => handleSwitchSet((setIdx + 1) % WORD_SETS.length)}
            className="surprise-btn cursor-pointer rounded-xl px-4 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            Next Word Search
          </button>
        </div>
      )}
    </div>
  );
}
