import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

// 0 = path, 1 = wall, S = (0,0), G = bottom-right open cell
const MAZES = [
  {
    id: 'garden',
    title: 'Garden Path',
    grid: [
      [0, 0, 1, 0, 0, 0, 1, 0, 0],
      [1, 0, 1, 0, 1, 0, 1, 0, 1],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0],
      [1, 1, 1, 0, 1, 1, 0, 1, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 0, 1, 1, 1],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  {
    id: 'meadow',
    title: 'Meadow Twist',
    grid: [
      [0, 1, 0, 0, 0, 1, 0, 0, 0],
      [0, 1, 0, 1, 0, 1, 0, 1, 0],
      [0, 0, 0, 1, 0, 0, 0, 1, 0],
      [1, 1, 0, 1, 1, 1, 0, 1, 0],
      [0, 0, 0, 0, 0, 1, 0, 0, 0],
      [0, 1, 1, 1, 0, 1, 1, 1, 0],
      [0, 0, 0, 1, 0, 0, 0, 1, 0],
      [1, 1, 0, 1, 1, 1, 0, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
];

const GOAL = { r: 8, c: 8 };

export default function MazePuzzle() {
  const [mazeIdx, setMazeIdx] = useState(0);
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [trail, setTrail] = useState(() => new Set(['0-0']));
  const [steps, setSteps] = useState(0);

  const maze = MAZES[mazeIdx];
  const isWon = pos.r === GOAL.r && pos.c === GOAL.c;

  const tryMove = useCallback(
    (dr, dc) => {
      if (pos.r === GOAL.r && pos.c === GOAL.c) return;
      const nr = pos.r + dr;
      const nc = pos.c + dc;
      if (nr < 0 || nr >= 9 || nc < 0 || nc >= 9) return;
      if (maze.grid[nr][nc] === 1) return;
      setPos({ r: nr, c: nc });
      setSteps((s) => s + 1);
      setTrail((prev) => {
        const next = new Set(prev);
        next.add(`${nr}-${nc}`);
        return next;
      });
    },
    [pos, maze.grid]
  );

  useEffect(() => {
    function handleKey(e) {
      const map = {
        ArrowUp: [-1, 0],
        KeyW: [-1, 0],
        ArrowDown: [1, 0],
        KeyS: [1, 0],
        ArrowLeft: [0, -1],
        KeyA: [0, -1],
        ArrowRight: [0, 1],
        KeyD: [0, 1],
      };
      if (map[e.code]) {
        e.preventDefault();
        tryMove(map[e.code][0], map[e.code][1]);
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tryMove]);

  function handleReset(idx = mazeIdx) {
    setMazeIdx(idx);
    setPos({ r: 0, c: 0 });
    setTrail(new Set(['0-0']));
    setSteps(0);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Top Bar */}
      <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {MAZES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleReset(idx)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                idx === mazeIdx
                  ? 'border-[#4D93EC] bg-[#EEF5FF] text-[#1D5DA8]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {m.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#ECF5FF] px-3 py-1.5 text-xs font-extrabold text-[#1D5DA8]">
            Steps: {steps}
          </span>
          <button
            type="button"
            onClick={() => handleReset()}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* 9x9 Maze Grid */}
      <div
        className="grid w-full max-w-[360px] grid-cols-9 gap-0.5 rounded-2xl border-2 border-[#A8CBE8] bg-[#D9EAF8] p-2 shadow-inner"
        aria-label="Maze escape grid"
      >
        {maze.grid.map((row, r) =>
          row.map((cell, c) => {
            const isPlayer = pos.r === r && pos.c === c;
            const isGoal = GOAL.r === r && GOAL.c === c;
            const visited = trail.has(`${r}-${c}`);
            const isAdjacent = Math.abs(pos.r - r) + Math.abs(pos.c - c) === 1 && cell === 0;

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => {
                  if (isAdjacent) tryMove(r - pos.r, c - pos.c);
                }}
                aria-label={cell === 1 ? 'Wall' : isGoal ? 'Trophy goal' : isPlayer ? 'Explorer' : 'Open path'}
                className={`flex aspect-square items-center justify-center rounded-md text-sm transition-colors sm:text-base ${
                  cell === 1
                    ? 'cursor-default bg-[#6F9AB8]'
                    : isPlayer
                      ? 'bg-[#FFE082] shadow-xs'
                      : isGoal
                        ? 'bg-[#FFF3C4]'
                        : visited
                          ? 'bg-[#E5F7EE]'
                          : isAdjacent
                            ? 'cursor-pointer bg-white hover:bg-[#FFF6DA]'
                            : 'bg-white'
                }`}
              >
                {isPlayer ? '🧭' : isGoal ? '🏆' : ''}
              </button>
            );
          })
        )}
      </div>

      {/* D-pad Controls */}
      <div className="flex flex-col items-center gap-1.5" aria-label="Maze controls">
        <button
          type="button"
          onClick={() => tryMove(-1, 0)}
          aria-label="Move up"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E4ECFF]"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => tryMove(0, -1)}
            aria-label="Move left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E4ECFF]"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => tryMove(1, 0)}
            aria-label="Move down"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E4ECFF]"
          >
            <ArrowDown className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => tryMove(0, 1)}
            aria-label="Move right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E4ECFF]"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {isWon && (
        <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B4E7BA] bg-[#ECFBED] px-4 py-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1E1B3A]">
            <Sparkles className="h-4 w-4 text-[#54BF6A]" />
            You reached the trophy in {steps} steps!
          </p>
          <button
            type="button"
            onClick={() => handleReset((mazeIdx + 1) % MAZES.length)}
            className="surprise-btn cursor-pointer rounded-xl px-4 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            Next Maze
          </button>
        </div>
      )}
    </div>
  );
}
