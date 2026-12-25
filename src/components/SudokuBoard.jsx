import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  ArrowLeft,
  Pencil,
  Undo2,
  Lightbulb,
  Eraser,
  ShieldCheck,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  generateSudoku,
  getTodaySeed,
  formatTime,
  recordSudokuWin,
} from '../utils/sudoku';

function cloneBoard(b) {
  return b.map((row) => [...row]);
}

function emptyNotes() {
  return Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => [])
  );
}

function cloneNotes(n) {
  return n.map((row) => row.map((cell) => [...cell]));
}

export default function SudokuBoard({ mode = 'easy', onBack, onStatsUpdate }) {
  const isTimeAttack = mode === 'time-attack';
  const isDaily = mode === 'daily';
  const difficultyKey = isTimeAttack ? 'easy' : isDaily ? 'medium' : mode;

  const [puzzle, setPuzzle] = useState(() =>
    generateSudoku(difficultyKey, isDaily ? getTodaySeed() : null)
  );
  const [board, setBoard] = useState(() => cloneBoard(puzzle.initial));
  const [notes, setNotes] = useState(() => emptyNotes());
  const [history, setHistory] = useState([]);
  const [selected, setSelected] = useState({ r: 0, c: 0 });
  const [notesMode, setNotesMode] = useState(false);
  const [autoCheck, setAutoCheck] = useState(true);
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0); // seconds passed
  const [mistakes, setMistakes] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [hintMessage, setHintMessage] = useState(null);
  const [hintCell, setHintCell] = useState(null);

  const TIME_LIMIT = 300; // 5:00 for Time Attack

  const isComplete = useMemo(() => {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] !== puzzle.solution[r][c]) return false;
      }
    }
    return true;
  }, [board, puzzle.solution]);

  const isTimeUp = isTimeAttack && !isComplete && elapsed >= TIME_LIMIT;

  // Record win once completed
  useEffect(() => {
    if (!isComplete) return;
    const statsKey = isDaily ? 'daily' : difficultyKey;
    const updated = recordSudokuWin(statsKey, elapsed);
    onStatsUpdate?.(updated);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete]);

  // Live Timer
  useEffect(() => {
    if (paused || isComplete || isTimeUp) return;
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [paused, isComplete, isTimeUp]);

  const digitCounts = useMemo(() => {
    const counts = Array(10).fill(0);
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const v = board[r][c];
        if (v >= 1 && v <= 9) counts[v]++;
      }
    }
    return counts;
  }, [board]);

  const startNewBoard = useCallback(() => {
    const fresh = generateSudoku(difficultyKey, isDaily ? getTodaySeed() : null);
    setPuzzle(fresh);
    setBoard(cloneBoard(fresh.initial));
    setNotes(emptyNotes());
    setHistory([]);
    setSelected({ r: 0, c: 0 });
    setElapsed(0);
    setMistakes(0);
    setHintsUsed(0);
    setHintMessage(null);
    setHintCell(null);
    setPaused(false);
  }, [difficultyKey, isDaily]);

  const pushHistory = useCallback(() => {
    setHistory((prev) => [
      ...prev.slice(-49),
      { board: cloneBoard(board), notes: cloneNotes(notes) },
    ]);
  }, [board, notes]);

  const handleNumberInput = useCallback(
    (num) => {
      if (paused || isComplete || isTimeUp) return;
      const { r, c } = selected;
      if (puzzle.initial[r][c] !== 0) return; // given clue locked

      setHintMessage(null);
      setHintCell(null);
      pushHistory();

      if (notesMode) {
        setNotes((prev) => {
          const next = cloneNotes(prev);
          const list = next[r][c];
          if (list.includes(num)) {
            next[r][c] = list.filter((x) => x !== num);
          } else {
            next[r][c] = [...list, num].sort((a, b) => a - b);
          }
          return next;
        });
        return;
      }

      if (autoCheck && num !== puzzle.solution[r][c]) {
        setMistakes((m) => m + 1);
      }

      setBoard((prev) => {
        const next = cloneBoard(prev);
        next[r][c] = num;
        return next;
      });
      setNotes((prev) => {
        const next = cloneNotes(prev);
        next[r][c] = [];
        return next;
      });
    },
    [paused, isComplete, isTimeUp, selected, puzzle, notesMode, autoCheck, pushHistory]
  );

  const handleErase = useCallback(() => {
    if (paused || isComplete || isTimeUp) return;
    const { r, c } = selected;
    if (puzzle.initial[r][c] !== 0) return;
    pushHistory();
    setBoard((prev) => {
      const next = cloneBoard(prev);
      next[r][c] = 0;
      return next;
    });
    setNotes((prev) => {
      const next = cloneNotes(prev);
      next[r][c] = [];
      return next;
    });
  }, [paused, isComplete, isTimeUp, selected, puzzle.initial, pushHistory]);

  const handleUndo = useCallback(() => {
    if (history.length === 0 || paused || isComplete || isTimeUp) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setBoard(last.board);
    setNotes(last.notes);
  }, [history, paused, isComplete, isTimeUp]);

  const handleSmartHint = useCallback(() => {
    if (paused || isComplete || isTimeUp) return;
    // Prefer selected cell if empty or mistaken, otherwise pick first empty/wrong cell
    let target = null;
    const { r: sr, c: sc } = selected;
    if (board[sr][sc] !== puzzle.solution[sr][sc]) {
      target = { r: sr, c: sc };
    } else {
      for (let r = 0; r < 9 && !target; r++) {
        for (let c = 0; c < 9 && !target; c++) {
          if (board[r][c] !== puzzle.solution[r][c]) {
            target = { r, c };
          }
        }
      }
    }
    if (!target) return;

    const correctVal = puzzle.solution[target.r][target.c];
    pushHistory();
    setBoard((prev) => {
      const next = cloneBoard(prev);
      next[target.r][target.c] = correctVal;
      return next;
    });
    setNotes((prev) => {
      const next = cloneNotes(prev);
      next[target.r][target.c] = [];
      return next;
    });
    setSelected(target);
    setHintCell(target);
    setHintsUsed((h) => h + 1);
    const boxNum = Math.floor(target.r / 3) * 3 + Math.floor(target.c / 3) + 1;
    setHintMessage(
      `Smart Hint: Placed ${correctVal} at Row ${target.r + 1}, Column ${target.c + 1} (Box ${boxNum}) — the only digit completing its row, column, and box rules.`
    );
  }, [paused, isComplete, isTimeUp, selected, board, puzzle.solution, pushHistory]);

  // Keyboard support
  useEffect(() => {
    function onKey(e) {
      if (e.key >= '1' && e.key <= '9') {
        handleNumberInput(Number(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        handleErase();
      } else if (e.key.toLowerCase() === 'n') {
        setNotesMode((v) => !v);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => ({ r: (s.r + 8) % 9, c: s.c }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => ({ r: (s.r + 1) % 9, c: s.c }));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelected((s) => ({ r: s.r, c: (s.c + 8) % 9 }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelected((s) => ({ r: s.r, c: (s.c + 1) % 9 }));
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleNumberInput, handleErase]);

  const modeTitle = isDaily
    ? 'Daily Sudoku'
    : isTimeAttack
      ? 'Time Attack (5:00)'
      : `${difficultyKey.charAt(0).toUpperCase() + difficultyKey.slice(1)} Sudoku`;

  const displayTime = isTimeAttack ? formatTime(TIME_LIMIT - elapsed) : formatTime(elapsed);
  const selectedVal = board[selected.r][selected.c];

  return (
    <div className="mx-auto max-w-[900px]">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFDBE9] bg-white px-4 py-2 text-sm font-bold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#F7F4FC]"
        >
          <ArrowLeft className="h-4 w-4" />
          All Levels
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-xl bg-[#F3EEFF] px-3 py-1.5 text-xs font-extrabold text-[#5B359F] sm:text-sm">
            {modeTitle}
          </span>
          <span className="rounded-xl bg-[#FFF0EC] px-3 py-1.5 text-xs font-extrabold text-[#B8462A]">
            Mistakes: {mistakes}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold ${
              isTimeAttack && TIME_LIMIT - elapsed <= 60
                ? 'bg-[#FFE3DF] text-[#C0392B]'
                : 'bg-[#EBFBF9] text-[#146D64]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {displayTime}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume timer' : 'Pause timer'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-white text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Split: 9x9 Board + Controls */}
      <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
        {/* Interactive 9x9 Sudoku Grid */}
        <div className="relative mx-auto w-full max-w-[480px] overflow-hidden rounded-2xl border-[3px] border-[#1E1B3A] bg-white shadow-lg">
          <div className="grid grid-cols-9" role="grid" aria-label="9 by 9 Sudoku board">
            {board.map((row, r) =>
              row.map((val, c) => {
                const isGiven = puzzle.initial[r][c] !== 0;
                const isSelected = selected.r === r && selected.c === c;
                const sameRowOrCol = selected.r === r || selected.c === c;
                const sameBox =
                  Math.floor(selected.r / 3) === Math.floor(r / 3) &&
                  Math.floor(selected.c / 3) === Math.floor(c / 3);
                const sameDigit = selectedVal !== 0 && val === selectedVal;
                const isMistake =
                  autoCheck && !isGiven && val !== 0 && val !== puzzle.solution[r][c];
                const isHinted = hintCell && hintCell.r === r && hintCell.c === c;

                const borderRight = c === 2 || c === 5 ? 'border-r-[2.5px] border-r-[#1E1B3A]' : c === 8 ? '' : 'border-r border-r-[#DEDAE9]';
                const borderBottom = r === 2 || r === 5 ? 'border-b-[2.5px] border-b-[#1E1B3A]' : r === 8 ? '' : 'border-b border-b-[#DEDAE9]';

                let bg = 'bg-white';
                if (isSelected) bg = 'bg-[#DDD0FC]';
                else if (isMistake) bg = 'bg-[#FFE0DC]';
                else if (isHinted) bg = 'bg-[#D6F5E7]';
                else if (sameDigit) bg = 'bg-[#FFF3BD]';
                else if (sameRowOrCol || sameBox) bg = 'bg-[#F6F3FC]';

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => setSelected({ r, c })}
                    aria-label={`Row ${r + 1} Column ${c + 1}${val ? `, value ${val}` : ', empty'}`}
                    className={`relative flex aspect-square cursor-pointer items-center justify-center transition-colors focus:outline-none ${bg} ${borderRight} ${borderBottom}`}
                  >
                    {val !== 0 ? (
                      <span
                        className={`font-display text-lg font-bold sm:text-2xl ${
                          isMistake
                            ? 'text-[#C63626]'
                            : isGiven
                              ? 'text-[#1E1B3A]'
                              : 'text-[#4B61D1]'
                        }`}
                      >
                        {val}
                      </span>
                    ) : notes[r][c].length > 0 ? (
                      <div className="grid h-full w-full grid-cols-3 grid-rows-3 p-[1px] text-[0.48rem] font-bold leading-none text-[#726C91] sm:text-[0.58rem]">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                          <span key={n} className="flex items-center justify-center">
                            {notes[r][c].includes(n) ? n : ''}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </button>
                );
              })
            )}
          </div>

          {/* Pause Overlay */}
          {paused && !isComplete && !isTimeUp && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/75 p-4 text-center backdrop-blur-sm">
              <p className="font-display text-2xl font-bold text-white">Game Paused</p>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
              >
                <Play className="h-4 w-4" />
                Resume
              </button>
            </div>
          )}

          {/* Time's Up Overlay */}
          {isTimeUp && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/75 p-4 text-center backdrop-blur-sm">
              <p className="font-display text-2xl font-bold text-white">Time&apos;s Up!</p>
              <p className="mt-1 text-sm font-semibold text-[#FFE694]">Give it another speedy run!</p>
              <button
                type="button"
                onClick={startNewBoard}
                className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </button>
            </div>
          )}
        </div>

        {/* Right-hand Controls & Number Pad */}
        <div className="flex flex-col gap-4">
          {/* Action Tools */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={history.length === 0}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DFDBE9] bg-white px-3 py-2.5 text-xs font-bold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#F7F4FC] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Undo2 className="h-4 w-4" />
              Undo
            </button>

            <button
              type="button"
              onClick={handleErase}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DFDBE9] bg-white px-3 py-2.5 text-xs font-bold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#FFF0EC]"
            >
              <Eraser className="h-4 w-4" />
              Erase
            </button>

            <button
              type="button"
              onClick={() => setNotesMode((v) => !v)}
              aria-pressed={notesMode}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold shadow-2xs transition-colors ${
                notesMode
                  ? 'border-[#9B6BE8] bg-[#F3EEFF] text-[#5B359F]'
                  : 'border-[#DFDBE9] bg-white text-[#1E1B3A] hover:bg-[#F7F4FC]'
              }`}
            >
              <Pencil className="h-4 w-4" />
              Notes {notesMode ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={handleSmartHint}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#EED99C] bg-[#FFF8DF] px-3 py-2.5 text-xs font-bold text-[#8A5C04] shadow-2xs transition-colors hover:bg-[#FCEFB8]"
            >
              <Lightbulb className="h-4 w-4" />
              Smart Hint
            </button>
          </div>

          {/* Auto-Check Toggle */}
          <button
            type="button"
            onClick={() => setAutoCheck((v) => !v)}
            aria-pressed={autoCheck}
            className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-colors ${
              autoCheck
                ? 'border-[#8DD3C9] bg-[#EBFBF9] text-[#146D64]'
                : 'border-[#DFDBE9] bg-white text-[#5C567A]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              Auto-Check Mistakes
            </span>
            <span className="rounded-full bg-white/80 px-2 py-0.5 text-[0.68rem] font-extrabold">
              {autoCheck ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* 1–9 Number Pad */}
          <div className="rounded-2xl border border-[#E7E3F1] bg-[#FAF8FF] p-3">
            <p className="mb-2 text-center text-[0.7rem] font-bold uppercase tracking-wider text-[#7A7499]">
              Number Pad {notesMode ? '(Pencil Mode)' : ''}
            </p>
            <div className="grid grid-cols-5 gap-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
                const remaining = 9 - digitCounts[num];
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleNumberInput(num)}
                    aria-label={`Enter ${num}`}
                    className={`relative flex h-12 cursor-pointer flex-col items-center justify-center rounded-xl border-2 font-display text-xl font-bold transition-all active:scale-95 ${
                      remaining <= 0
                        ? 'border-[#E6E3EF] bg-[#F1EFF6] text-[#9E98B5]'
                        : 'border-[#DED7F0] bg-white text-[#1E1B3A] shadow-2xs hover:border-[#9B6BE8] hover:bg-[#F3EEFF]'
                    }`}
                  >
                    <span>{num}</span>
                    {remaining > 0 && (
                      <span className="absolute right-1.5 top-0.5 text-[0.55rem] font-extrabold text-[#9B6BE8]">
                        {remaining}
                      </span>
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={startNewBoard}
                className="flex h-12 cursor-pointer items-center justify-center gap-1 rounded-xl border-2 border-[#CBBCEB] bg-[#F3EEFF] px-2 text-xs font-extrabold text-[#5B359F] hover:bg-[#E7DCFC] lg:col-span-3"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New Board
              </button>
            </div>
          </div>

          {/* Hint Explanation */}
          {hintMessage && (
            <div
              role="status"
              className="rounded-2xl border border-[#F3DE9A] bg-[#FFFBE6] px-4 py-3 text-xs font-semibold leading-relaxed text-[#7A5409]"
            >
              {hintMessage}
            </div>
          )}

          {/* Win Banner */}
          {isComplete && (
            <div className="rounded-2xl border border-[#96DEC9] bg-[#E8FAF3] p-4 text-center">
              <p className="flex items-center justify-center gap-1.5 font-display text-xl font-bold text-[#146D64]">
                <Sparkles className="h-5 w-5" />
                Sudoku Solved! 🎉
              </p>
              <p className="mt-1 text-xs font-bold text-[#2D6E62]">
                Time: {formatTime(elapsed)} · Mistakes: {mistakes} · Hints: {hintsUsed}
              </p>
              <button
                type="button"
                onClick={startNewBoard}
                className="surprise-btn mt-3 cursor-pointer rounded-xl px-5 py-2 text-xs font-bold text-[#1E1B3A]"
              >
                Play Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
