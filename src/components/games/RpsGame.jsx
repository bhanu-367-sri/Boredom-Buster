import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const CHOICES = [
  { id: 'rock', label: 'Rock', emoji: '✊', bg: 'bg-[#FFEBE4] border-[#F5BBA5] hover:bg-[#FFD9CC]' },
  { id: 'paper', label: 'Paper', emoji: '✋', bg: 'bg-[#E9FBF2] border-[#AEE5C9] hover:bg-[#D2F5E5]' },
  { id: 'scissors', label: 'Scissors', emoji: '✌️', bg: 'bg-[#F3EEFF] border-[#CFC0EE] hover:bg-[#E5DBFC]' },
];

function decideOutcome(player, cpu) {
  if (player === cpu) return 'draw';
  if (
    (player === 'rock' && cpu === 'scissors') ||
    (player === 'paper' && cpu === 'rock') ||
    (player === 'scissors' && cpu === 'paper')
  ) {
    return 'win';
  }
  return 'loss';
}

export default function RpsGame({ onScoreUpdate }) {
  const [tally, setTally] = useState({ wins: 0, draws: 0, losses: 0 });
  const [totalWins, setTotalWins] = useState(() => loadHighScores().rps || 0);
  const [lastRound, setLastRound] = useState(null); // { player, cpu, outcome }

  function playRound(playerId) {
    const cpuChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
    const playerChoice = CHOICES.find((c) => c.id === playerId);
    const outcome = decideOutcome(playerId, cpuChoice.id);

    setLastRound({ player: playerChoice, cpu: cpuChoice, outcome });

    setTally((prev) => ({
      wins: prev.wins + (outcome === 'win' ? 1 : 0),
      draws: prev.draws + (outcome === 'draw' ? 1 : 0),
      losses: prev.losses + (outcome === 'loss' ? 1 : 0),
    }));

    if (outcome === 'win') {
      const { scores } = saveHighScore('rps', 1, 'increment');
      setTotalWins(scores.rps);
      onScoreUpdate?.(scores);
    }
  }

  function resetSession() {
    setTally({ wins: 0, draws: 0, losses: 0 });
    setLastRound(null);
  }

  const outcomeBanner = lastRound
    ? lastRound.outcome === 'win'
      ? { text: 'You Win! 🎉', style: 'bg-[#DCF6E5] text-[#18764C]' }
      : lastRound.outcome === 'loss'
        ? { text: 'Computer Wins!', style: 'bg-[#FFE5E2] text-[#B83B2A]' }
        : { text: "It's a Draw! 🤝", style: 'bg-[#FDF0BD] text-[#8A5C04]' }
    : null;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Scoreboard */}
      <div className="grid w-full max-w-[380px] grid-cols-3 gap-2.5 text-center">
        <div className="rounded-2xl bg-[#E9FBF2] py-2.5">
          <p className="text-[0.68rem] font-extrabold uppercase text-[#18764C]">Wins</p>
          <p className="font-display text-2xl font-bold text-[#1E1B3A]">{tally.wins}</p>
        </div>
        <div className="rounded-2xl bg-[#FFF8DF] py-2.5">
          <p className="text-[0.68rem] font-extrabold uppercase text-[#8A5C04]">Draws</p>
          <p className="font-display text-2xl font-bold text-[#1E1B3A]">{tally.draws}</p>
        </div>
        <div className="rounded-2xl bg-[#FFF0EC] py-2.5">
          <p className="text-[0.68rem] font-extrabold uppercase text-[#B8462A]">Losses</p>
          <p className="font-display text-2xl font-bold text-[#1E1B3A]">{tally.losses}</p>
        </div>
      </div>

      {/* Arena */}
      <div className="flex w-full max-w-[380px] flex-col items-center gap-3 rounded-3xl border-2 border-[#E4E0EE] bg-[#FAF8FF] p-5 text-center">
        {lastRound ? (
          <>
            <div className="flex w-full items-center justify-around">
              <div>
                <p className="text-[0.68rem] font-bold uppercase text-[#6E6890]">You</p>
                <p className="mt-1 text-5xl" aria-label={lastRound.player.label}>
                  {lastRound.player.emoji}
                </p>
                <p className="mt-1 text-xs font-extrabold text-[#1E1B3A]">{lastRound.player.label}</p>
              </div>
              <span className="font-display text-lg font-bold text-[#9B94B8]">VS</span>
              <div>
                <p className="text-[0.68rem] font-bold uppercase text-[#6E6890]">Computer</p>
                <p className="mt-1 text-5xl" aria-label={lastRound.cpu.label}>
                  {lastRound.cpu.emoji}
                </p>
                <p className="mt-1 text-xs font-extrabold text-[#1E1B3A]">{lastRound.cpu.label}</p>
              </div>
            </div>
            <p className={`rounded-full px-4 py-1 text-sm font-extrabold ${outcomeBanner.style}`}>
              {outcomeBanner.text}
            </p>
          </>
        ) : (
          <p className="py-5 text-sm font-bold text-[#5E587D]">
            Pick Rock, Paper, or Scissors below to start a round!
          </p>
        )}
      </div>

      {/* Choice Buttons */}
      <div className="grid w-full max-w-[380px] grid-cols-3 gap-3">
        {CHOICES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => playRound(c.id)}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 py-4 transition-all active:scale-95 ${c.bg}`}
          >
            <span className="text-3xl sm:text-4xl" aria-hidden="true">
              {c.emoji}
            </span>
            <span className="mt-1.5 text-xs font-extrabold text-[#1E1B3A] sm:text-sm">
              {c.label}
            </span>
          </button>
        ))}
      </div>

      {/* Footer note & Reset */}
      <div className="flex w-full max-w-[380px] items-center justify-between text-xs font-bold text-[#6E6890]">
        <span>All-time Wins: {totalWins}</span>
        <button
          type="button"
          onClick={resetSession}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
