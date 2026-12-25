import React, { useState } from 'react';
import { RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { saveHighScore } from '../../utils/scores';

const DOT_PUZZLES = [
  {
    id: 'dino',
    title: 'Happy Dino',
    fillColor: '#A9E6DC',
    strokeColor: '#368E88',
    dots: [
      { x: 185, y: 74 },  // 1 crown
      { x: 235, y: 66 },  // 2 snout top
      { x: 256, y: 88 },  // 3 snout tip
      { x: 242, y: 112 }, // 4 chin
      { x: 214, y: 122 }, // 5 neck
      { x: 218, y: 162 }, // 6 chest
      { x: 208, y: 202 }, // 7 front leg out
      { x: 182, y: 202 }, // 8 front foot
      { x: 178, y: 172 }, // 9 belly
      { x: 146, y: 174 }, // 10 belly left
      { x: 138, y: 202 }, // 11 back foot
      { x: 112, y: 202 }, // 12 back leg out
      { x: 108, y: 168 }, // 13 hip
      { x: 66, y: 158 },  // 14 tail tip
      { x: 100, y: 130 }, // 15 tail top
      { x: 142, y: 102 }, // 16 back ridge
    ],
    extra: (
      <g>
        <path d="M142 102L152 80L166 90M166 86L178 60L188 74" fill="#D5C2FA" stroke="#5B359F" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="228" cy="84" r="4" fill="#1E1B3A" />
        <path d="M236 100Q244 104 250 96" stroke="#1E1B3A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="216" cy="96" r="5" fill="#FFB3B8" opacity="0.8" />
      </g>
    ),
  },
  {
    id: 'star',
    title: 'Sparkle Star',
    fillColor: '#FFE58C',
    strokeColor: '#C98F14',
    dots: [
      { x: 170, y: 34 },  // 1 top
      { x: 198, y: 98 },  // 2 inner
      { x: 268, y: 104 }, // 3 right
      { x: 214, y: 148 }, // 4 inner
      { x: 232, y: 216 }, // 5 bottom right
      { x: 170, y: 178 }, // 6 inner bottom
      { x: 108, y: 216 }, // 7 bottom left
      { x: 126, y: 148 }, // 8 inner
      { x: 72, y: 104 },  // 9 left
      { x: 142, y: 98 },  // 10 inner
    ],
    extra: (
      <g>
        <circle cx="154" cy="128" r="4.5" fill="#1E1B3A" />
        <circle cx="186" cy="128" r="4.5" fill="#1E1B3A" />
        <path d="M158 144Q170 156 182 144" stroke="#1E1B3A" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="142" cy="138" r="6" fill="#FF9EAB" opacity="0.7" />
        <circle cx="198" cy="138" r="6" fill="#FF9EAB" opacity="0.7" />
      </g>
    ),
  },
  {
    id: 'boat',
    title: 'Sunny Sailboat',
    fillColor: '#FFD5C2',
    strokeColor: '#B85437',
    dots: [
      { x: 166, y: 42 },  // 1 sail top
      { x: 238, y: 142 }, // 2 sail right
      { x: 166, y: 142 }, // 3 sail base
      { x: 166, y: 158 }, // 4 hull deck mid
      { x: 256, y: 158 }, // 5 bow right
      { x: 224, y: 204 }, // 6 keel right
      { x: 104, y: 204 }, // 7 keel left
      { x: 76, y: 158 },  // 8 stern left
      { x: 154, y: 158 }, // 9 mast left
      { x: 154, y: 74 },  // 10 small sail
      { x: 102, y: 142 }, // 11 left sail corner
      { x: 154, y: 142 }, // 12 base
    ],
    extra: (
      <g>
        <path d="M40 208Q95 198 150 208T260 208T310 204" stroke="#5B9FEF" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="272" cy="54" r="18" fill="#FFE07D" />
      </g>
    ),
  },
];

export default function DotsGame({ onScoreUpdate }) {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [connectedCount, setConnectedCount] = useState(0);
  const [wrongDot, setWrongDot] = useState(null);

  const puzzle = DOT_PUZZLES[puzzleIdx];
  const totalDots = puzzle.dots.length;
  const isComplete = connectedCount >= totalDots;

  function handleDotClick(idx) {
    if (isComplete) return;
    if (idx === connectedCount) {
      const next = connectedCount + 1;
      setConnectedCount(next);
      setWrongDot(null);
      if (next === totalDots) {
        const { scores } = saveHighScore('combine-dots', 1, 'increment');
        onScoreUpdate?.(scores);
      }
    } else {
      setWrongDot(idx);
      setTimeout(() => setWrongDot(null), 400);
    }
  }

  function handleSwitchPuzzle(nextIndex) {
    setPuzzleIdx(nextIndex);
    setConnectedCount(0);
    setWrongDot(null);
  }

  const linePoints = puzzle.dots
    .slice(0, connectedCount)
    .map((d) => `${d.x},${d.y}`)
    .join(' ');

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* Puzzle Selector & Progress */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {DOT_PUZZLES.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitchPuzzle(i)}
              className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors ${
                i === puzzleIdx
                  ? 'border-[#E6AF24] bg-[#FFF7D6] text-[#8A5C04]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FDF0BD] px-3 py-1.5 text-xs font-extrabold text-[#8A5C04]">
            {isComplete ? 'Complete!' : `Next dot: ${connectedCount + 1} / ${totalDots}`}
          </span>
          <button
            type="button"
            onClick={() => setConnectedCount(0)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="w-full overflow-hidden rounded-2xl border-2 border-[#F0DC9E] bg-[#FFFDF5] shadow-inner">
        <svg viewBox="0 0 340 245" className="block w-full select-none" aria-label={`Connect the dots puzzle: ${puzzle.title}`}>
          {/* Revealed colorful shape on complete */}
          {isComplete && (
            <>
              <polygon
                points={puzzle.dots.map((d) => `${d.x},${d.y}`).join(' ')}
                fill={puzzle.fillColor}
                stroke={puzzle.strokeColor}
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {puzzle.extra}
            </>
          )}

          {/* Connected lines so far */}
          {!isComplete && connectedCount > 1 && (
            <polyline
              points={linePoints}
              fill="none"
              stroke={puzzle.strokeColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Faint hint outline on complete vs numbered dots */}
          {!isComplete &&
            puzzle.dots.map((dot, idx) => {
              const isDone = idx < connectedCount;
              const isNext = idx === connectedCount;
              const isWrong = wrongDot === idx;

              return (
                <g
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className="cursor-pointer"
                  role="button"
                  aria-label={`Dot ${idx + 1}`}
                >
                  {isNext && (
                    <circle cx={dot.x} cy={dot.y} r="17" fill="#FFD35C" opacity="0.35" className="animate-pulse" />
                  )}
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r={isNext ? 11 : 9}
                    fill={isWrong ? '#FF6E66' : isDone ? puzzle.strokeColor : isNext ? '#FFBE38' : '#FFFFFF'}
                    stroke="#1E1B3A"
                    strokeWidth="2.2"
                  />
                  <text
                    x={dot.x}
                    y={dot.y + 4}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill={isDone || isWrong ? '#FFFFFF' : '#1E1B3A'}
                    fontFamily="Fredoka, sans-serif"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
        </svg>
      </div>

      {/* Completion Banner */}
      {isComplete && (
        <div className="flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#F3DC92] bg-[#FFF7D6] px-4 py-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1E1B3A]">
            <Sparkles className="h-4 w-4 text-[#E6AF24]" />
            You revealed the {puzzle.title}!
          </p>
          <button
            type="button"
            onClick={() => handleSwitchPuzzle((puzzleIdx + 1) % DOT_PUZZLES.length)}
            className="surprise-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            Next Drawing
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
