import React, { useState, useEffect } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const ANIMAL_EMOJIS = [
  { emoji: '🐱', label: 'Cat', bg: 'bg-[#FFEBE4]' },
  { emoji: '🦁', label: 'Lion', bg: 'bg-[#FFF3CF]' },
  { emoji: '🐼', label: 'Panda', bg: 'bg-[#EEF3F8]' },
  { emoji: '🐰', label: 'Bunny', bg: 'bg-[#F3ECFF]' },
  { emoji: '🐸', label: 'Frog', bg: 'bg-[#E3F9EA]' },
  { emoji: '🦊', label: 'Fox', bg: 'bg-[#FFE8DA]' },
  { emoji: '🐨', label: 'Koala', bg: 'bg-[#ECF2F9]' },
  { emoji: '🦋', label: 'Butterfly', bg: 'bg-[#E7F4FF]' },
];

function createDeck() {
  const doubled = ANIMAL_EMOJIS.flatMap((item, idx) => [
    { ...item, pairId: idx, uid: `${idx}-a` },
    { ...item, pairId: idx, uid: `${idx}-b` },
  ]);
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export default function MemoryMatchGame({ onScoreUpdate }) {
  const [deck, setDeck] = useState(() => createDeck());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState(() => loadHighScores()['memory-match']);

  const isWon = matched.length === ANIMAL_EMOJIS.length;

  useEffect(() => {
    if (flipped.length !== 2) return;
    const [firstIdx, secondIdx] = flipped;
    const first = deck[firstIdx];
    const second = deck[secondIdx];
    setMoves((m) => m + 1);
    setLocked(true);

    if (first.pairId === second.pairId) {
      const nextMatched = [...matched, first.pairId];
      setMatched(nextMatched);
      setFlipped([]);
      setLocked(false);

      if (nextMatched.length === ANIMAL_EMOJIS.length) {
        const finalMoves = moves + 1;
        const { scores } = saveHighScore('memory-match', finalMoves, 'min');
        setBestMoves(scores['memory-match']);
        onScoreUpdate?.(scores);
      }
    } else {
      const t = setTimeout(() => {
        setFlipped([]);
        setLocked(false);
      }, 650);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  function handleCardClick(idx) {
    if (locked) return;
    if (flipped.includes(idx)) return;
    if (matched.includes(deck[idx].pairId)) return;
    setFlipped((prev) => [...prev, idx]);
  }

  function handleRestart() {
    setDeck(createDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Stats Bar */}
      <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FDF0BD] px-3 py-1.5 text-xs font-extrabold text-[#8A5C04]">
            Moves: {moves}
          </span>
          <span className="rounded-xl bg-[#E9FBF2] px-3 py-1.5 text-xs font-extrabold text-[#18764C]">
            Pairs: {matched.length}/{ANIMAL_EMOJIS.length}
          </span>
          {bestMoves !== null && (
            <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-xs font-extrabold text-[#353FA3]">
              Best: {bestMoves}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Deck
        </button>
      </div>

      {/* 4x4 Card Grid */}
      <div
        className="grid w-full max-w-[390px] grid-cols-4 gap-2.5 rounded-2xl border-2 border-[#F4DF9B] bg-[#FFFDF2] p-3"
        aria-label="Memory match cards"
      >
        {deck.map((card, idx) => {
          const isFaceUp = flipped.includes(idx) || matched.includes(card.pairId);
          const isDone = matched.includes(card.pairId);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              aria-label={isFaceUp ? card.label : `Hidden card ${idx + 1}`}
              aria-pressed={isFaceUp}
              className={`flex aspect-square cursor-pointer items-center justify-center rounded-xl border-2 text-3xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6AF24] sm:text-4xl ${
                isFaceUp
                  ? `${card.bg} ${isDone ? 'border-[#54BF6A] opacity-90' : 'border-[#E6AF24]'} scale-[1.02]`
                  : 'border-[#E8B5C8] bg-gradient-to-br from-[#FCD6E3] to-[#E6DAFC] hover:-translate-y-0.5 hover:shadow-sm'
              }`}
            >
              {isFaceUp ? (
                <span aria-hidden="true">{card.emoji}</span>
              ) : (
                <span aria-hidden="true" className="text-lg font-extrabold text-[#9A6388]/70">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Win Banner */}
      {isWon && (
        <div className="flex w-full max-w-[390px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B4E7BA] bg-[#ECFBED] px-4 py-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1E1B3A]">
            <Sparkles className="h-4 w-4 text-[#54BF6A]" />
            All matched in {moves} moves!
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="surprise-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
