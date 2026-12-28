import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Clock } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const GAME_DURATION = 30;

export default function WhackAMoleGame({ onScoreUpdate }) {
  const [status, setStatus] = useState('idle'); // idle | playing | over
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [activeHole, setActiveHole] = useState(-1);
  const [whackedHole, setWhackedHole] = useState(-1);
  const [best, setBest] = useState(() => loadHighScores()['whack-a-mole'] || 0);
  const scoreRef = useRef(0);

  const pickNextHole = useCallback((prev) => {
    let next;
    do {
      next = Math.floor(Math.random() * 9);
    } while (next === prev);
    return next;
  }, []);

  const startGame = useCallback(() => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setWhackedHole(-1);
    setActiveHole(Math.floor(Math.random() * 9));
    setStatus('playing');
  }, []);

  // Countdown timer
  useEffect(() => {
    if (status !== 'playing') return;
    const t = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus('over');
          setActiveHole(-1);
          const { scores } = saveHighScore('whack-a-mole', scoreRef.current, 'max');
          setBest(scores['whack-a-mole']);
          onScoreUpdate?.(scores);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [status, onScoreUpdate]);

  // Mole pop loop (gets slightly faster as score climbs)
  useEffect(() => {
    if (status !== 'playing') return;
    const popMs = Math.max(580, 950 - score * 20);
    const id = setInterval(() => {
      setActiveHole((prev) => pickNextHole(prev));
    }, popMs);
    return () => clearInterval(id);
  }, [status, score, pickNextHole]);

  function handleWhack(holeIdx) {
    if (status !== 'playing' || holeIdx !== activeHole) return;
    scoreRef.current += 1;
    setScore(scoreRef.current);
    setWhackedHole(holeIdx);
    setActiveHole(pickNextHole(holeIdx));
    setTimeout(() => setWhackedHole(-1), 180);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Scoreboard */}
      <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FFF0EC] px-3 py-1.5 text-sm font-extrabold text-[#B8462A]">
            Score: {score}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-extrabold ${
              timeLeft <= 5 && status === 'playing'
                ? 'bg-[#FFE0DC] text-[#C0392B]'
                : 'bg-[#E9FBF2] text-[#18764C]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {timeLeft}s
          </span>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {status === 'idle' ? 'Start' : 'Restart'}
          </button>
        </div>
      </div>

      {/* 3x3 Garden Board */}
      <div className="relative w-full max-w-[390px] overflow-hidden rounded-3xl border-2 border-[#AEE0B5] bg-gradient-to-b from-[#E5F9E7] to-[#B7E6B9] p-4 shadow-inner">
        <div className="grid grid-cols-3 gap-3 sm:gap-4" aria-label="Whack-a-Mole board">
          {Array.from({ length: 9 }).map((_, idx) => {
            const hasMole = status === 'playing' && activeHole === idx;
            const justWhacked = whackedHole === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleWhack(idx)}
                aria-label={hasMole ? 'Whack mole!' : `Empty hole ${idx + 1}`}
                className="relative flex aspect-square cursor-pointer flex-col items-center justify-end overflow-hidden rounded-2xl bg-[#9CD69E]/60 pb-2 transition-transform active:scale-95"
              >
                {/* Mole popping out */}
                <div
                  className={`pointer-events-none relative z-10 flex flex-col items-center transition-all duration-150 ${
                    hasMole ? 'translate-y-1 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-75'
                  }`}
                >
                  <div className="flex h-12 w-12 flex-col items-center justify-center rounded-t-full border-2 border-[#533422] bg-[#C48F64] pt-2 shadow-xs sm:h-14 sm:w-14">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#1E1B3A]" />
                      <span className="h-2 w-2 rounded-full bg-[#1E1B3A]" />
                    </div>
                    <span className="mt-1 h-2.5 w-4 rounded-full border border-[#533422] bg-[#FF9FA8]" />
                  </div>
                </div>

                {/* Bonk flash */}
                {justWhacked && (
                  <span className="pointer-events-none absolute top-1.5 z-20 rounded-full bg-[#FFE07D] px-2 py-0.5 text-[0.62rem] font-extrabold text-[#1E1B3A] shadow-xs">
                    +1!
                  </span>
                )}

                {/* Dirt hole rim */}
                <div className="absolute bottom-1.5 h-5 w-[80%] rounded-full border-2 border-[#533422] bg-[#7D543A]" />
              </button>
            );
          })}
        </div>

        {/* Idle Overlay */}
        {status === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/45 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white drop-shadow">Pop &amp; Bonk!</p>
            <p className="mt-1 text-xs font-semibold text-white/90">
              Tap every mole that pops up before 30 seconds end.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <Play className="h-4 w-4" />
              Start Game
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {status === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/60 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">Time&apos;s Up!</p>
            <p className="mt-1 text-sm font-bold text-[#FFE694]">Moles Bonked: {score}</p>
            <button
              type="button"
              onClick={startGame}
              className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      <p className="text-center text-xs font-semibold text-[#6E6890]">
        Moles pop faster as your score grows!
      </p>
    </div>
  );
}
