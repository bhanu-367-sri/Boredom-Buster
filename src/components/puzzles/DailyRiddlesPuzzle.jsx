import React, { useState } from 'react';
import { Lightbulb, CheckCircle2, Eye, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { RIDDLES_DATA } from '../../data/puzzles';

export default function DailyRiddlesPuzzle({ onPointsEarned }) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [statusById, setStatusById] = useState({}); // { [id]: 'solved' | 'revealed' }
  const [feedback, setFeedback] = useState(null); // { type: 'ok' | 'wrong', text: string }
  const [points, setPoints] = useState(0);

  const riddle = RIDDLES_DATA[index];
  const riddleStatus = statusById[riddle.id];
  const solvedCount = Object.values(statusById).filter((v) => v === 'solved').length;

  function goTo(nextIdx) {
    setIndex(nextIdx);
    setInput('');
    setShowHint(false);
    setFeedback(null);
  }

  function handleCheck(e) {
    e.preventDefault();
    if (riddleStatus) return;
    const cleaned = input.trim().toLowerCase().replace(/[^a-z\s]/g, '');
    if (!cleaned) return;

    const isMatch = riddle.answers.some(
      (ans) => cleaned === ans || cleaned.includes(ans)
    );

    if (isMatch) {
      const earned = showHint ? 5 : 10;
      setPoints((p) => p + earned);
      setStatusById((prev) => ({ ...prev, [riddle.id]: 'solved' }));
      setFeedback({ type: 'ok', text: `Spot on! "${riddle.displayAnswer}" (+${earned} pts)` });
      onPointsEarned?.(earned);
    } else {
      setFeedback({ type: 'wrong', text: 'Not quite! Try another guess or peek at the hint.' });
    }
  }

  function handleReveal() {
    if (riddleStatus) return;
    setStatusById((prev) => ({ ...prev, [riddle.id]: 'revealed' }));
    setFeedback({ type: 'info', text: `Answer: ${riddle.displayAnswer}` });
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Top Stats */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FFF0EC] px-3 py-1.5 text-xs font-extrabold text-[#B8462A]">
            Riddle {index + 1} / {RIDDLES_DATA.length}
          </span>
          <span className="rounded-xl bg-[#E9FBF2] px-3 py-1.5 text-xs font-extrabold text-[#18764C]">
            Solved: {solvedCount}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-xl bg-[#FDF0BD] px-3 py-1.5 text-xs font-extrabold text-[#8A5C04]">
          <Sparkles className="h-3.5 w-3.5" />
          Points: {points}
        </span>
      </div>

      {/* Progress Dots */}
      <div className="flex flex-wrap items-center gap-1.5">
        {RIDDLES_DATA.map((r, i) => {
          const st = statusById[r.id];
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Jump to riddle ${i + 1}`}
              className={`h-7 w-7 cursor-pointer rounded-full border text-xs font-extrabold transition-all ${
                i === index
                  ? 'border-[#1E1B3A] bg-[#1E1B3A] text-white'
                  : st === 'solved'
                    ? 'border-[#45BE86] bg-[#D6F5E7] text-[#18764C]'
                    : st === 'revealed'
                      ? 'border-[#E6AF24] bg-[#FFF4CC] text-[#8A5C04]'
                      : 'border-[#E2DDEC] bg-white text-[#645E85] hover:bg-[#F3EEFF]'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Riddle Card */}
      <div className="rounded-2xl border-[1.8px] border-[#F8C6B6] bg-[#FFF4EF] p-5 sm:p-6">
        <p className="font-display text-[1.2rem] font-bold leading-relaxed text-[#1E1B3A] sm:text-[1.35rem]">
          &ldquo;{riddle.question}&rdquo;
        </p>

        {showHint && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#F3DE9A] bg-[#FFFBE6] px-3.5 py-2.5 text-sm font-semibold text-[#7A5409]">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#E6AF24]" />
            <span>Hint: {riddle.hint}</span>
          </div>
        )}

        {/* Answer Input */}
        <form onSubmit={handleCheck} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={Boolean(riddleStatus)}
            placeholder="Type your answer..."
            aria-label="Your riddle answer"
            className="h-11 flex-1 rounded-xl border border-[#E4C9C0] bg-white px-4 text-sm font-semibold text-[#1E1B3A] placeholder:text-[#9C8B88] focus:border-[#F58262] focus:outline-none focus:ring-2 focus:ring-[#FCD9CE] disabled:bg-[#F7F4F3]"
          />
          <button
            type="submit"
            disabled={Boolean(riddleStatus)}
            className="surprise-btn h-11 cursor-pointer rounded-xl px-5 text-sm font-bold text-[#1E1B3A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            Check Answer
          </button>
        </form>

        {/* Actions: Hint & Reveal */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EED99C] bg-white px-3 py-1.5 text-xs font-bold text-[#8A5C04] hover:bg-[#FFF9E3]"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          {!riddleStatus && (
            <button
              type="button"
              onClick={handleReveal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#4A446B] hover:bg-[#F5F2FC]"
            >
              <Eye className="h-3.5 w-3.5" />
              Reveal Answer
            </button>
          )}
        </div>

        {/* Feedback */}
        {feedback && (
          <div
            role="status"
            className={`mt-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-bold ${
              feedback.type === 'ok'
                ? 'bg-[#DCF6E5] text-[#18764C]'
                : feedback.type === 'wrong'
                  ? 'bg-[#FFE5E2] text-[#B83B2A]'
                  : 'bg-[#EDE6FD] text-[#5B359F]'
            }`}
          >
            {feedback.type === 'ok' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => goTo((index - 1 + RIDDLES_DATA.length) % RIDDLES_DATA.length)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-4 py-2 text-sm font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <button
          type="button"
          onClick={() => goTo((index + 1) % RIDDLES_DATA.length)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-4 py-2 text-sm font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          Next Riddle
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
