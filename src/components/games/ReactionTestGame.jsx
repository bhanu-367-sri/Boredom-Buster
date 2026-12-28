import React, { useState, useRef, useEffect } from 'react';
import { Zap, RotateCcw } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

export default function ReactionTestGame({ onScoreUpdate }) {
  const [phase, setPhase] = useState('idle'); // idle | waiting | go | early | result
  const [ms, setMs] = useState(null);
  const [history, setHistory] = useState([]);
  const [best, setBest] = useState(() => loadHighScores()['reaction-test']);
  const timerRef = useRef(null);
  const goAtRef = useRef(0);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function startTest() {
    clearTimeout(timerRef.current);
    setPhase('waiting');
    setMs(null);
    const delay = 1400 + Math.floor(Math.random() * 2400);
    timerRef.current = setTimeout(() => {
      goAtRef.current = performance.now();
      setPhase('go');
    }, delay);
  }

  function handlePadPress() {
    if (phase === 'idle' || phase === 'early' || phase === 'result') {
      startTest();
      return;
    }
    if (phase === 'waiting') {
      clearTimeout(timerRef.current);
      setPhase('early');
      return;
    }
    if (phase === 'go') {
      const elapsed = Math.max(1, Math.round(performance.now() - goAtRef.current));
      setMs(elapsed);
      setPhase('result');
      setHistory((prev) => [elapsed, ...prev].slice(0, 5));
      const { scores } = saveHighScore('reaction-test', elapsed, 'min');
      setBest(scores['reaction-test']);
      onScoreUpdate?.(scores);
    }
  }

  const padConfig =
    phase === 'waiting'
      ? {
          bg: 'bg-[#FF8E88] border-[#D95B55] text-white',
          title: 'Wait for Green...',
          sub: 'Do not tap yet!',
        }
      : phase === 'go'
        ? {
            bg: 'bg-[#32C48D] border-[#1F8A62] text-white',
            title: 'TAP NOW!',
            sub: 'Click as fast as you can!',
          }
        : phase === 'early'
          ? {
              bg: 'bg-[#FFE6A3] border-[#E0B03B] text-[#1E1B3A]',
              title: 'Too Soon!',
              sub: 'Wait until the box turns green. Tap to try again.',
            }
          : phase === 'result'
            ? {
                bg: 'bg-[#E9FBF2] border-[#5AC997] text-[#146D64]',
                title: `${ms} ms`,
                sub: ms < 250 ? 'Lightning fast! Tap to try again.' : 'Nice reflex! Tap to try again.',
              }
            : {
                bg: 'bg-[#EEF5FF] border-[#96C2F5] text-[#1E1B3A]',
                title: 'Ready?',
                sub: 'Tap here to start. Click again the instant it turns green!',
              };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
        <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
          Fastest: {best !== null && best !== undefined ? `${best} ms` : '—'}
        </span>
        <button
          type="button"
          onClick={() => {
            clearTimeout(timerRef.current);
            setPhase('idle');
            setMs(null);
          }}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Main Click/Tap Pad */}
      <button
        type="button"
        onClick={handlePadPress}
        className={`flex h-56 w-full max-w-[440px] cursor-pointer flex-col items-center justify-center rounded-3xl border-[3px] p-6 text-center shadow-md transition-colors duration-100 select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1E1B3A]/20 ${padConfig.bg}`}
      >
        <Zap className="mb-2 h-8 w-8" />
        <p className="font-display text-3xl font-bold sm:text-4xl">{padConfig.title}</p>
        <p className="mt-1.5 text-sm font-bold opacity-90">{padConfig.sub}</p>
      </button>

      {/* Recent Attempts */}
      {history.length > 0 && (
        <div className="flex w-full max-w-[440px] flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-bold text-[#6E6890]">Recent:</span>
          {history.map((val, idx) => (
            <span
              key={idx}
              className="rounded-full bg-[#F3EEFF] px-3 py-1 text-xs font-extrabold text-[#5B359F]"
            >
              {val} ms
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
