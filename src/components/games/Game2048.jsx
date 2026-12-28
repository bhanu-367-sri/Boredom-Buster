import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const SIZE = 4;

const TILE_STYLES = {
  0: 'bg-[#EDE6D6] text-transparent',
  2: 'bg-[#FFF9ED] text-[#5C4E3C]',
  4: 'bg-[#FFEBC7] text-[#5C462A]',
  8: 'bg-[#FFCCA3] text-[#FFFFFF]',
  16: 'bg-[#FFA68A] text-[#FFFFFF]',
  32: 'bg-[#FF8C7A] text-[#FFFFFF]',
  64: 'bg-[#F56C63] text-[#FFFFFF]',
  128: 'bg-[#FFE07D] text-[#5C4308]',
  256: 'bg-[#FCD25B] text-[#5C4308]',
  512: 'bg-[#B693F6] text-[#FFFFFF]',
  1024: 'bg-[#72C4EB] text-[#FFFFFF]',
  2048: 'bg-[#3FC0B4] text-[#FFFFFF]',
};

function emptyBoard() {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
}

function cloneBoard(b) {
  return b.map((row) => [...row]);
}

function addRandomTile(board) {
  const empty = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const next = cloneBoard(board);
  next[r][c] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

function createInitialBoard() {
  return addRandomTile(addRandomTile(emptyBoard()));
}

function slideRowLeft(row) {
  const compact = row.filter((v) => v !== 0);
  const result = [];
  let gained = 0;
  let i = 0;
  while (i < compact.length) {
    if (i + 1 < compact.length && compact[i] === compact[i + 1]) {
      const merged = compact[i] * 2;
      result.push(merged);
      gained += merged;
      i += 2;
    } else {
      result.push(compact[i]);
      i += 1;
    }
  }
  while (result.length < SIZE) result.push(0);
  return { row: result, gained };
}

function moveBoard(board, dir) {
  let next = cloneBoard(board);
  let totalGained = 0;
  let changed = false;

  const rotateRight = (m) =>
    Array.from({ length: SIZE }, (_, r) =>
      Array.from({ length: SIZE }, (__, c) => m[SIZE - 1 - c][r])
    );

  // Rotate so every direction becomes "left"
  const rotations = dir === 'left' ? 0 : dir === 'down' ? 1 : dir === 'right' ? 2 : 3;
  for (let k = 0; k < rotations; k++) next = rotateRight(next);

  const moved = next.map((row) => {
    const { row: newRow, gained } = slideRowLeft(row);
    totalGained += gained;
    if (newRow.some((v, idx) => v !== row[idx])) changed = true;
    return newRow;
  });

  // Rotate back
  let restored = moved;
  const back = (4 - rotations) % 4;
  for (let k = 0; k < back; k++) restored = rotateRight(restored);

  return { board: restored, gained: totalGained, changed };
}

function canMove(board) {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const v = board[r][c];
      if (v === 0) return true;
      if (r + 1 < SIZE && board[r + 1][c] === v) return true;
      if (c + 1 < SIZE && board[r][c + 1] === v) return true;
    }
  }
  return false;
}

export default function Game2048({ onScoreUpdate }) {
  const [board, setBoard] = useState(() => createInitialBoard());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => loadHighScores()['2048'] || 0);
  const [wonShown, setWonShown] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const touchStartRef = useRef(null);

  const performMove = useCallback(
    (dir) => {
      if (gameOver) return;
      const { board: moved, gained, changed } = moveBoard(board, dir);
      if (!changed) return;

      const withTile = addRandomTile(moved);
      const nextScore = score + gained;
      setBoard(withTile);
      setScore(nextScore);

      if (nextScore > best) {
        const { scores } = saveHighScore('2048', nextScore, 'max');
        setBest(scores['2048']);
        onScoreUpdate?.(scores);
      }

      if (!wonShown && withTile.some((row) => row.includes(2048))) {
        setWonShown(true);
      }

      if (!canMove(withTile)) {
        setGameOver(true);
      }
    },
    [board, score, best, gameOver, wonShown, onScoreUpdate]
  );

  // Arrow keys & WASD
  useEffect(() => {
    function onKey(e) {
      const map = {
        ArrowLeft: 'left',
        KeyA: 'left',
        ArrowRight: 'right',
        KeyD: 'right',
        ArrowUp: 'up',
        KeyW: 'up',
        ArrowDown: 'down',
        KeyS: 'down',
      };
      if (map[e.code]) {
        e.preventDefault();
        performMove(map[e.code]);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [performMove]);

  function handleTouchStart(e) {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  }

  function handleTouchEnd(e) {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      performMove(dx > 0 ? 'right' : 'left');
    } else {
      performMove(dy > 0 ? 'down' : 'up');
    }
  }

  function handleRestart() {
    setBoard(createInitialBoard());
    setScore(0);
    setGameOver(false);
    setWonShown(false);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Scoreboard */}
      <div className="flex w-full max-w-[348px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FDF0BD] px-3 py-1.5 text-sm font-extrabold text-[#8A5C04]">
            Score: {score}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Game
        </button>
      </div>

      {/* 4x4 Grid */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative grid w-full max-w-[348px] touch-none grid-cols-4 gap-2.5 rounded-3xl border-2 border-[#DACDAE] bg-[#E3D5BA] p-3 shadow-inner"
        aria-label="2048 tile board"
      >
        {board.map((row, r) =>
          row.map((val, c) => (
            <div
              key={`${r}-${c}`}
              className={`flex aspect-square items-center justify-center rounded-xl font-display font-bold shadow-2xs transition-all duration-100 ${
                TILE_STYLES[val] || 'bg-[#1E1B3A] text-white'
              } ${val >= 1024 ? 'text-xl' : val >= 128 ? 'text-2xl' : 'text-3xl'}`}
            >
              {val || ''}
            </div>
          ))
        )}

        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[#1E1B3A]/65 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">No More Moves!</p>
            <p className="mt-1 text-sm font-bold text-[#FFE694]">Final Score: {score}</p>
            <button
              type="button"
              onClick={handleRestart}
              className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {wonShown && !gameOver && (
        <div className="flex items-center gap-2 rounded-xl border border-[#8DD3C9] bg-[#EBFBF9] px-4 py-2 text-xs font-extrabold text-[#146D64]">
          <Sparkles className="h-4 w-4" />
          You reached 2048! Keep sliding for an even higher score!
        </div>
      )}

      {/* On-screen arrow buttons */}
      <div className="flex flex-col items-center gap-1.5" aria-label="2048 directional buttons">
        <button
          type="button"
          onClick={() => performMove('up')}
          aria-label="Slide up"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#FDF0BD]"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => performMove('left')}
            aria-label="Slide left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#FDF0BD]"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => performMove('down')}
            aria-label="Slide down"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#FDF0BD]"
          >
            <ArrowDown className="h-4.5 w-4.5" />
          </button>
          <button
            type="button"
            onClick={() => performMove('right')}
            aria-label="Slide right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#FDF0BD]"
          >
            <ArrowRight className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
