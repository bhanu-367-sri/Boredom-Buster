import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const PADS = [
  { id: 0, label: 'Mint', base: 'bg-[#5EDBC4]', lit: 'bg-[#B8FFF1] scale-[1.04] ring-4 ring-[#5EDBC4]/70', freq: 330 },
  { id: 1, label: 'Coral', base: 'bg-[#FF8E7A]', lit: 'bg-[#FFD2CA] scale-[1.04] ring-4 ring-[#FF8E7A]/70', freq: 392 },
  { id: 2, label: 'Yellow', base: 'bg-[#FFE073]', lit: 'bg-[#FFF5C4] scale-[1.04] ring-4 ring-[#FFE073]/70', freq: 440 },
  { id: 3, label: 'Lavender', base: 'bg-[#B593FA]', lit: 'bg-[#E3D4FF] scale-[1.04] ring-4 ring-[#B593FA]/70', freq: 523 },
];

function playTone(freq) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.18);
  } catch {
    // ignore audio errors
  }
}

export default function SimonSaysGame({ onScoreUpdate }) {
  const [sequence, setSequence] = useState([]);
  const [userIdx, setUserIdx] = useState(0);
  const [activePad, setActivePad] = useState(null);
  const [phase, setPhase] = useState('idle'); // idle | showing | input | over
  const [round, setRound] = useState(0);
  const [best, setBest] = useState(() => loadHighScores()['simon-says'] || 0);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const playSequence = useCallback(
    (seq) => {
      clearTimers();
      setPhase('showing');
      setActivePad(null);

      seq.forEach((padId, stepIdx) => {
        const startAt = 480 + stepIdx * 620;
        timersRef.current.push(
          setTimeout(() => {
            setActivePad(padId);
            playTone(PADS[padId].freq);
          }, startAt)
        );
        timersRef.current.push(
          setTimeout(() => {
            setActivePad(null);
          }, startAt + 380)
        );
      });

      timersRef.current.push(
        setTimeout(() => {
          setUserIdx(0);
          setPhase('input');
        }, 480 + seq.length * 620)
      );
    },
    [clearTimers]
  );

  const startGame = useCallback(() => {
    clearTimers();
    const first = [Math.floor(Math.random() * 4)];
    setSequence(first);
    setRound(1);
    setUserIdx(0);
    playSequence(first);
  }, [clearTimers, playSequence]);

  function handlePadClick(padId) {
    if (phase !== 'input') return;
    setActivePad(padId);
    playTone(PADS[padId].freq);
    timersRef.current.push(setTimeout(() => setActivePad(null), 200));

    if (padId !== sequence[userIdx]) {
      setPhase('over');
      const cleared = Math.max(0, round - 1);
      const { scores } = saveHighScore('simon-says', cleared, 'max');
      setBest(scores['simon-says']);
      onScoreUpdate?.(scores);
      return;
    }

    const nextIdx = userIdx + 1;
    if (nextIdx === sequence.length) {
      const completed = round;
      const { scores } = saveHighScore('simon-says', completed, 'max');
      setBest(scores['simon-says']);
      onScoreUpdate?.(scores);

      const nextSeq = [...sequence, Math.floor(Math.random() * 4)];
      setSequence(nextSeq);
      setRound(completed + 1);
      setPhase('showing');
      timersRef.current.push(setTimeout(() => playSequence(nextSeq), 420));
    } else {
      setUserIdx(nextIdx);
    }
  }

  const statusText =
    phase === 'idle'
      ? 'Press Start to watch the first color!'
      : phase === 'showing'
        ? 'Watch the color pattern...'
        : phase === 'input'
          ? `Your turn! (${userIdx + 1} of ${sequence.length})`
          : `Wrong color! You cleared ${Math.max(0, round - 1)} round${round - 1 === 1 ? '' : 's'}.`;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[330px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#F3EEFF] px-3 py-1.5 text-sm font-extrabold text-[#5B359F]">
            Round: {round}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
        </div>

        <button
          type="button"
          onClick={startGame}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          {phase === 'idle' ? <Play className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
          {phase === 'idle' ? 'Start' : 'Restart'}
        </button>
      </div>

      <p
        className={`rounded-full px-4 py-1.5 text-center text-xs font-extrabold sm:text-sm ${
          phase === 'over'
            ? 'bg-[#FFE5E2] text-[#B83B2A]'
            : phase === 'input'
              ? 'bg-[#E9FBF2] text-[#18764C]'
              : 'bg-[#F3EEFF] text-[#5B359F]'
        }`}
      >
        {statusText}
      </p>

      {/* 2x2 Glowing Pastel Pads */}
      <div className="grid w-full max-w-[300px] grid-cols-2 gap-3.5 rounded-3xl border-4 border-[#1E1B3A] bg-[#1E1B3A] p-4 shadow-xl">
        {PADS.map((pad) => {
          const isLit = activePad === pad.id;
          return (
            <button
              key={pad.id}
              type="button"
              disabled={phase !== 'input'}
              onClick={() => handlePadClick(pad.id)}
              aria-label={pad.label}
              className={`aspect-square cursor-pointer rounded-2xl border-2 border-white/30 transition-all duration-150 disabled:cursor-default ${
                isLit ? pad.lit : `${pad.base} hover:brightness-105`
              }`}
            />
          );
        })}
      </div>

      {(phase === 'idle' || phase === 'over') && (
        <button
          type="button"
          onClick={startGame}
          className="surprise-btn inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
        >
          {phase === 'idle' ? <Play className="h-4 w-4" /> : <RotateCcw className="h-4 w-4" />}
          {phase === 'idle' ? 'Start Sequence' : 'Play Again'}
        </button>
      )}
    </div>
  );
}
