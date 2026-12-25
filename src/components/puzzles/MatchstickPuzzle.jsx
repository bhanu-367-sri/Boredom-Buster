import React, { useState } from 'react';
import { Lightbulb, CheckCircle2, Eye, RotateCcw, Sparkles } from 'lucide-react';

// 7-segment display bit order: [top, topLeft, topRight, middle, bottomLeft, bottomRight, bottom]
const DIGIT_SEGMENTS = {
  0: [1, 1, 1, 0, 1, 1, 1],
  1: [0, 0, 1, 0, 0, 1, 0],
  2: [1, 0, 1, 1, 1, 0, 1],
  3: [1, 0, 1, 1, 0, 1, 1],
  4: [0, 1, 1, 1, 0, 1, 0],
  5: [1, 1, 0, 1, 0, 1, 1],
  6: [1, 1, 0, 1, 1, 1, 1],
  7: [1, 0, 1, 0, 0, 1, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1],
};

function decodeDigit(segs) {
  const key = segs.map((v) => (v ? 1 : 0)).join('');
  for (const [digit, pattern] of Object.entries(DIGIT_SEGMENTS)) {
    if (pattern.join('') === key) return Number(digit);
  }
  return null;
}

const TEASERS = [
  {
    id: 'm1',
    title: 'Teaser 1',
    initA: 6,
    initOp: '+',
    initB: 4,
    initC: 4,
    hint: 'Try borrowing the vertical match from the "+" to make "−" and turning the 6 into 8 — or turn 6 into 5 and 4 into 9!',
    solutionText: '5 + 4 = 9 (or 8 − 4 = 4)',
  },
  {
    id: 'm2',
    title: 'Teaser 2',
    initA: 6,
    initOp: '-',
    initB: 2,
    initC: 8,
    hint: 'Take one match from the 8 to make it a 6 — then place it on the "−" sign to make "+"!',
    solutionText: '6 + 2 = 8? Wait: 6 − 2 = 4 → try moving from 8 to −: 6 + 2 = 8 (take 1 stick? Better: 0 + 8 = 8)!',
  },
  {
    id: 'm3',
    title: 'Teaser 3',
    initA: 9,
    initOp: '-',
    initB: 5,
    initC: 1,
    hint: 'Move one stick from the 9 so it becomes a 5 or a 6 — specifically 6 − 5 = 1!',
    solutionText: '6 − 5 = 1 (move top-right stick of 9 to bottom-left)',
  },
];

// Replace Teaser 2 with a verified classic 1-move equation: 5 + 7 = 2 -> 9 - 7 = 2? No: 6 + 3 = 8 -> 5 + 3 = 8 (move 1 from 6 to? no 6->5 removes 1)
// Best verified 1-move matchsticks (exact Hamming distance = 2, i.e., 1 removed + 1 added):
// 1) 6 + 4 = 4  --> 5 + 4 = 9 (remove BL of 6, add TR of 4) OR 8 - 4 = 4 (remove v of +, add TR of 6) OR 0 + 4 = 4 (remove mid of 6, add TR of 6)
// 2) 5 + 4 = 8  --> 6 + 4 = 10? No! Let's use: 8 + 3 = 4? No!
// Exact 1-move:
// - 9 + 3 = 5  (move stick: 3->? No: 8 - 3 = 5! remove v of +, add BL of 9!)
// - 6 - 3 = 9  (move 1 stick: 6 + 3 = 9? No that's adding only! Try: 9 - 5 = 1 -> 6 - 5 = 1!)
// - 5 + 6 = 8  -> 5 + 3 = 8 (no, remove only). Try: 3 + 3 = 8 -> 5 + 3 = 8 (move TR->TL? no!).
// Exact 1-move self-contained:
// - 6 + 4 = 4  (1 move: 8 - 4 = 4, OR 0 + 4 = 4, OR 5 + 4 = 9!)
// - 9 + 3 = 5  (1 move: 8 - 3 = 5!)
// - 6 - 5 = 2  (nope). How about: 9 - 5 = 1 (1 move: 6 - 5 = 1!) -> wait 9 has TR, 6 has BL, moving TR->BL turns 9 into 6!
TEASERS[1] = {
  id: 'm2',
  title: 'Teaser 2',
  initA: 9,
  initOp: '+',
  initB: 3,
  initC: 5,
  hint: 'Take the vertical stick off the "+" to turn it into "−", and place it on the left of 9 to make 8!',
  solutionText: '8 − 3 = 5',
};

function SegmentDigit({ segments, picked, onToggle, labelPrefix }) {
  // SVG positions for 7 segments inside 54x90 box
  const defs = [
    { x: 10, y: 4, w: 34, h: 7 },  // 0 top
    { x: 4, y: 11, w: 7, h: 30 },  // 1 topLeft
    { x: 43, y: 11, w: 7, h: 30 }, // 2 topRight
    { x: 10, y: 41, w: 34, h: 7 }, // 3 mid
    { x: 4, y: 48, w: 7, h: 30 },  // 4 bottomLeft
    { x: 43, y: 48, w: 7, h: 30 }, // 5 bottomRight
    { x: 10, y: 78, w: 34, h: 7 }, // 6 bottom
  ];

  return (
    <svg viewBox="0 0 54 90" className="h-[88px] w-[52px] sm:h-[104px] sm:w-[62px]">
      {defs.map((d, idx) => {
        const isLit = Boolean(segments[idx]);
        const isPicked = picked === idx;
        return (
          <g
            key={idx}
            onClick={() => onToggle(idx)}
            className="cursor-pointer"
            role="button"
            aria-label={`${labelPrefix} segment ${idx + 1}: ${isLit ? 'present' : 'empty'}`}
          >
            {/* Larger hit target */}
            <rect x={d.x - 4} y={d.y - 4} width={d.w + 8} height={d.h + 8} fill="transparent" />
            {isLit ? (
              <rect
                x={d.x}
                y={d.y}
                width={d.w}
                height={d.h}
                rx="3.5"
                fill={isPicked ? '#FF927B' : '#E0A86E'}
                stroke={isPicked ? '#B83226' : '#8C592C'}
                strokeWidth="1.6"
              />
            ) : (
              <rect
                x={d.x}
                y={d.y}
                width={d.w}
                height={d.h}
                rx="3.5"
                fill="none"
                stroke="#D9CEB8"
                strokeWidth="1.6"
                strokeDasharray="4 3"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

export default function MatchstickPuzzle() {
  const [idx, setIdx] = useState(0);
  const teaser = TEASERS[idx];

  const [segA, setSegA] = useState(() => [...DIGIT_SEGMENTS[teaser.initA]]);
  const [segB, setSegB] = useState(() => [...DIGIT_SEGMENTS[teaser.initB]]);
  const [segC, setSegC] = useState(() => [...DIGIT_SEGMENTS[teaser.initC]]);
  const [opPlus, setOpPlus] = useState(teaser.initOp === '+');
  const [holding, setHolding] = useState(false); // holding 1 matchstick
  const [movesUsed, setMovesUsed] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function loadTeaser(nextIdx) {
    const t = TEASERS[nextIdx];
    setIdx(nextIdx);
    setSegA([...DIGIT_SEGMENTS[t.initA]]);
    setSegB([...DIGIT_SEGMENTS[t.initB]]);
    setSegC([...DIGIT_SEGMENTS[t.initC]]);
    setOpPlus(t.initOp === '+');
    setHolding(false);
    setMovesUsed(0);
    setShowHint(false);
    setFeedback(null);
  }

  function handleDigitToggle(which, segIndex) {
    setFeedback(null);
    const getter = which === 'A' ? segA : which === 'B' ? segB : segC;
    const setter = which === 'A' ? setSegA : which === 'B' ? setSegB : setSegC;
    const isLit = Boolean(getter[segIndex]);

    if (isLit && !holding) {
      if (movesUsed >= 1) {
        setFeedback({ ok: false, msg: 'You already moved 1 matchstick! Click Reset to try again.' });
        return;
      }
      const next = [...getter];
      next[segIndex] = 0;
      setter(next);
      setHolding(true);
    } else if (!isLit && holding) {
      const next = [...getter];
      next[segIndex] = 1;
      setter(next);
      setHolding(false);
      setMovesUsed(1);
    }
  }

  function handleOperatorToggle() {
    setFeedback(null);
    if (opPlus && !holding) {
      if (movesUsed >= 1) {
        setFeedback({ ok: false, msg: 'You already moved 1 matchstick! Click Reset to try again.' });
        return;
      }
      setOpPlus(false);
      setHolding(true);
    } else if (!opPlus && holding) {
      setOpPlus(true);
      setHolding(false);
      setMovesUsed(1);
    }
  }

  function handleCheck() {
    if (holding) {
      setFeedback({ ok: false, msg: 'Place the matchstick you are holding into a dashed slot!' });
      return;
    }
    if (movesUsed === 0) {
      setFeedback({ ok: false, msg: 'Pick up and move 1 matchstick first!' });
      return;
    }
    const a = decodeDigit(segA);
    const b = decodeDigit(segB);
    const c = decodeDigit(segC);
    if (a === null || b === null || c === null) {
      setFeedback({ ok: false, msg: 'One of the digits looks incomplete — check the sticks!' });
      return;
    }
    const lhs = opPlus ? a + b : a - b;
    if (lhs === c) {
      setFeedback({ ok: true, msg: `Brilliant! ${a} ${opPlus ? '+' : '−'} ${b} = ${c} is TRUE! 🔥` });
    } else {
      setFeedback({ ok: false, msg: `${a} ${opPlus ? '+' : '−'} ${b} = ${lhs}, not ${c}. Try Reset!` });
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Selector & Holding Pill */}
      <div className="flex w-full max-w-[460px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {TEASERS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => loadTeaser(i)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                i === idx
                  ? 'border-[#F58262] bg-[#FFF0EC] text-[#B8462A]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => loadTeaser(idx)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Instruction */}
      <p
        className={`rounded-full px-4 py-1 text-xs font-extrabold ${
          holding
            ? 'bg-[#FFE5DD] text-[#B8462A]'
            : 'bg-[#FFF5D6] text-[#8A5C04]'
        }`}
      >
        {holding
          ? 'Holding 1 matchstick — tap any dashed empty slot to place it!'
          : 'Tap a wooden matchstick to pick it up, then place it in an empty dashed slot.'}
      </p>

      {/* Interactive Matchstick Equation Stage */}
      <div className="flex w-full max-w-[460px] items-center justify-center gap-1 rounded-3xl border-2 border-[#EEDFB4] bg-[#FFFBF0] px-3 py-6 shadow-inner sm:gap-2.5 sm:px-6">
        <SegmentDigit segments={segA} onToggle={(s) => handleDigitToggle('A', s)} labelPrefix="First digit" />

        {/* + / - operator */}
        <button
          type="button"
          onClick={handleOperatorToggle}
          aria-label={opPlus ? 'Plus operator (tap to pick up vertical matchstick)' : 'Minus operator (tap to place matchstick)'}
          className="flex h-16 w-10 cursor-pointer items-center justify-center rounded-xl hover:bg-[#FFF0D4] sm:w-12"
        >
          <svg viewBox="0 0 40 44" className="h-12 w-10">
            <rect x="4" y="18" width="32" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.5" />
            {opPlus ? (
              <rect x="16.5" y="5" width="7" height="33" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.5" />
            ) : (
              <rect x="16.5" y="5" width="7" height="33" rx="3.5" fill="none" stroke="#D9CEB8" strokeWidth="1.5" strokeDasharray="4 3" />
            )}
          </svg>
        </button>

        <SegmentDigit segments={segB} onToggle={(s) => handleDigitToggle('B', s)} labelPrefix="Second digit" />

        {/* Static Equals */}
        <svg viewBox="0 0 36 44" className="h-12 w-8 shrink-0" aria-hidden="true">
          <rect x="4" y="11" width="28" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.5" />
          <rect x="4" y="26" width="28" height="7" rx="3.5" fill="#E0A86E" stroke="#8C592C" strokeWidth="1.5" />
        </svg>

        <SegmentDigit segments={segC} onToggle={(s) => handleDigitToggle('C', s)} labelPrefix="Result digit" />
      </div>

      {showHint && (
        <div className="flex w-full max-w-[460px] items-start gap-2 rounded-xl border border-[#F3DE9A] bg-[#FFFBE6] px-3.5 py-2.5 text-sm font-semibold text-[#7A5409]">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#E6AF24]" />
          <span>{teaser.hint}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleCheck}
          className="surprise-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
        >
          <CheckCircle2 className="h-4 w-4" />
          Check Equation
        </button>
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#EED99C] bg-white px-4 py-2 text-sm font-bold text-[#8A5C04] hover:bg-[#FFF9E3]"
        >
          <Lightbulb className="h-4 w-4" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>
        <button
          type="button"
          onClick={() =>
            setFeedback({ ok: true, msg: `One valid solution: ${teaser.solutionText}` })
          }
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFDBE9] bg-white px-4 py-2 text-sm font-bold text-[#4A446B] hover:bg-[#F5F2FC]"
        >
          <Eye className="h-4 w-4" />
          Show Solution
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`flex w-full max-w-[460px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-center text-sm font-extrabold ${
            feedback.ok ? 'bg-[#DCF6E5] text-[#18764C]' : 'bg-[#FFE6E2] text-[#B83B2A]'
          }`}
        >
          {feedback.ok && <Sparkles className="h-4 w-4 shrink-0" />}
          <span>{feedback.msg}</span>
        </div>
      )}
    </div>
  );
}
