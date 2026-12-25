import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Lightbulb, Sparkles } from 'lucide-react';

const LOGIC_PUZZLES = [
  {
    id: 'pets',
    title: 'Pet Parade',
    rows: ['Maya', 'Leo', 'Zara'],
    cols: ['🐱 Cat', '🐶 Dog', '🐰 Bunny'],
    clues: [
      'Maya is allergic to dogs, so she does not own the Dog.',
      'Leo loves hopping animals — his pet is the Bunny.',
      'Zara walks her pet with a leash at the park every morning.',
    ],
    hint: 'Start with Clue 2: mark ✓ for Leo + Bunny, then eliminate Bunny from Maya and Zara!',
    // rowIdx -> colIdx
    solution: [0, 2, 1],
  },
  {
    id: 'snacks',
    title: 'Snack Club',
    rows: ['Ava', 'Sam', 'Nia'],
    cols: ['🍓 Berry', '🍪 Cookie', '🍎 Apple'],
    clues: [
      'Sam didn’t bring anything baked or crunchy red.',
      'Ava picked the sweet treat fresh from the oven.',
      'Nia packed a crisp orchard fruit in her lunchbox.',
    ],
    hint: 'Clue 2 directly pairs Ava with the Cookie. That leaves Berry and Apple!',
    solution: [1, 0, 2],
  },
];

function emptyGrid() {
  return [
    ['', '', ''],
    ['', '', ''],
    ['', '', ''],
  ];
}

export default function LogicGridPuzzle() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [grid, setGrid] = useState(() => emptyGrid());
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, msg: string }

  const puzzle = LOGIC_PUZZLES[puzzleIdx];

  function cycleCell(r, c) {
    setStatus(null);
    setGrid((prev) => {
      const next = prev.map((row) => [...row]);
      const cur = next[r][c];
      next[r][c] = cur === '' ? '✓' : cur === '✓' ? '✕' : '';
      return next;
    });
  }

  function handleCheck() {
    let allCorrect = true;
    for (let r = 0; r < 3; r++) {
      const checks = grid[r].filter((v) => v === '✓');
      if (checks.length !== 1 || grid[r][puzzle.solution[r]] !== '✓') {
        allCorrect = false;
        break;
      }
    }
    if (allCorrect) {
      setStatus({ ok: true, msg: 'Deduction solved! Every match is spot on!' });
    } else {
      setStatus({
        ok: false,
        msg: 'Not quite yet — make sure each person has exactly one ✓ matching all clues.',
      });
    }
  }

  function handleSwitch(idx) {
    setPuzzleIdx(idx);
    setGrid(emptyGrid());
    setShowHint(false);
    setStatus(null);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Puzzle Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {LOGIC_PUZZLES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitch(idx)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                idx === puzzleIdx
                  ? 'border-[#9B6BE8] bg-[#F3EEFF] text-[#5B359F]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setGrid(emptyGrid());
            setStatus(null);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Grid
        </button>
      </div>

      {/* Clues Box */}
      <div className="rounded-2xl border border-[#D8CDF2] bg-[#F6F2FF] p-4">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#5B359F]">
          Clues
        </p>
        <ul className="mt-2 space-y-1.5 text-sm font-semibold text-[#2E284E]">
          {puzzle.clues.map((clue, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-[#5B359F]">
                {i + 1}
              </span>
              <span>{clue}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Matrix */}
      <div className="overflow-x-auto">
        <table className="mx-auto w-full max-w-[440px] border-separate border-spacing-1.5">
          <thead>
            <tr>
              <th className="w-20 text-left text-xs font-bold text-[#7A7499]">Tap cells</th>
              {puzzle.cols.map((col) => (
                <th
                  key={col}
                  className="rounded-xl bg-[#F3EEFF] px-2 py-2 text-center text-xs font-extrabold text-[#1E1B3A] sm:text-sm"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {puzzle.rows.map((rowName, r) => (
              <tr key={rowName}>
                <th className="rounded-xl bg-[#FAF8FF] px-2.5 py-2 text-left text-xs font-extrabold text-[#1E1B3A] sm:text-sm">
                  {rowName}
                </th>
                {puzzle.cols.map((_, c) => {
                  const val = grid[r][c];
                  return (
                    <td key={c}>
                      <button
                        type="button"
                        onClick={() => cycleCell(r, c)}
                        aria-label={`${rowName} with ${puzzle.cols[c]}: ${val || 'empty'}`}
                        className={`flex h-13 w-full cursor-pointer items-center justify-center rounded-xl border-2 text-xl font-extrabold transition-all sm:h-14 ${
                          val === '✓'
                            ? 'border-[#45BE86] bg-[#E3F9EE] text-[#18764C]'
                            : val === '✕'
                              ? 'border-[#F2B5AF] bg-[#FFF0EE] text-[#C04A3A]'
                              : 'border-[#E2DDEC] bg-white text-[#A099BD] hover:border-[#9B6BE8]'
                        }`}
                      >
                        {val || '·'}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showHint && (
        <div className="flex items-start gap-2 rounded-xl border border-[#F3DE9A] bg-[#FFFBE6] px-3.5 py-2.5 text-sm font-semibold text-[#7A5409]">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#E6AF24]" />
          <span>{puzzle.hint}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={handleCheck}
          className="surprise-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
        >
          <CheckCircle2 className="h-4 w-4" />
          Check Solution
        </button>
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EED99C] bg-white px-4 py-2 text-sm font-bold text-[#8A5C04] hover:bg-[#FFF9E3]"
        >
          <Lightbulb className="h-4 w-4" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>
      </div>

      {status && (
        <div
          role="status"
          className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold ${
            status.ok ? 'bg-[#DCF6E5] text-[#18764C]' : 'bg-[#FFE6E2] text-[#B83B2A]'
          }`}
        >
          {status.ok && <Sparkles className="h-4 w-4" />}
          <span>{status.msg}</span>
        </div>
      )}
    </div>
  );
}
