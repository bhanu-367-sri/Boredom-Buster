import React, { useState, useEffect } from 'react';
import { RotateCcw, Users, Bot } from 'lucide-react';
import { saveHighScore } from '../../utils/scores';

const LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board) {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every(Boolean)) return { winner: 'draw', line: [] };
  return { winner: null, line: [] };
}

function pickBotMove(board) {
  // 1. Win if possible
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const next = [...board];
      next[i] = 'O';
      if (checkWinner(next).winner === 'O') return i;
    }
  }
  // 2. Block X from winning
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      const next = [...board];
      next[i] = 'X';
      if (checkWinner(next).winner === 'X') return i;
    }
  }
  // 3. Prefer center, corners, then edges
  const preferred = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  return preferred.find((idx) => !board[idx]) ?? -1;
}

export default function TicTacToeGame({ onScoreUpdate }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState('bot'); // 'bot' | '2p'
  const [tally, setTally] = useState({ X: 0, O: 0, draws: 0 });

  const { winner, line } = checkWinner(board);

  // Trigger bot move in vs Bot mode
  useEffect(() => {
    if (mode !== 'bot' || xIsNext || winner) return;
    const t = setTimeout(() => {
      const move = pickBotMove(board);
      if (move === -1) return;
      const next = [...board];
      next[move] = 'O';
      const result = checkWinner(next);
      setBoard(next);
      setXIsNext(true);
      if (result.winner === 'O') {
        setTally((prev) => ({ ...prev, O: prev.O + 1 }));
      } else if (result.winner === 'draw') {
        setTally((prev) => ({ ...prev, draws: prev.draws + 1 }));
      }
    }, 340);
    return () => clearTimeout(t);
  }, [mode, xIsNext, winner, board]);

  function handleCellClick(idx) {
    if (board[idx] || winner) return;
    if (mode === 'bot' && !xIsNext) return;

    const next = [...board];
    const mark = xIsNext ? 'X' : 'O';
    next[idx] = mark;
    const result = checkWinner(next);
    setBoard(next);
    setXIsNext(!xIsNext);

    if (result.winner === 'X') {
      setTally((prev) => ({ ...prev, X: prev.X + 1 }));
      const { scores } = saveHighScore('tic-tac-toe', 1, 'increment');
      onScoreUpdate?.(scores);
    } else if (result.winner === 'O') {
      setTally((prev) => ({ ...prev, O: prev.O + 1 }));
    } else if (result.winner === 'draw') {
      setTally((prev) => ({ ...prev, draws: prev.draws + 1 }));
    }
  }

  function handleNewRound() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  }

  const statusText = winner
    ? winner === 'draw'
      ? "It's a Draw! 🤝"
      : `${winner} Wins! 🎉`
    : mode === 'bot'
      ? xIsNext
        ? 'Your Turn (X)'
        : 'Bot Thinking (O)...'
      : `Player ${xIsNext ? 'X' : 'O'}'s Turn`;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Mode Switch + Tally */}
      <div className="flex w-full max-w-[330px] flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[#E4E0EE] bg-[#F8F6FC] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('bot');
              handleNewRound();
            }}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              mode === 'bot' ? 'bg-[#1E1B3A] text-white' : 'text-[#504A70] hover:bg-white'
            }`}
          >
            <Bot className="h-3.5 w-3.5" />
            vs Bot
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('2p');
              handleNewRound();
            }}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
              mode === '2p' ? 'bg-[#1E1B3A] text-white' : 'text-[#504A70] hover:bg-white'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            2 Players
          </button>
        </div>

        <button
          type="button"
          onClick={handleNewRound}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          New Round
        </button>
      </div>

      {/* Turn / Result Pill */}
      <p className="rounded-full bg-[#EEF5FF] px-4 py-1 text-sm font-extrabold text-[#1E1B3A]">
        {statusText}
      </p>

      {/* Dark Glowing Neon Pastel Grid */}
      <div
        className="grid w-full max-w-[300px] grid-cols-3 gap-2.5 rounded-3xl bg-[#1D2240] p-3.5 shadow-lg"
        aria-label="Tic-Tac-Toe board"
      >
        {board.map((cell, idx) => {
          const isWinning = line.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              aria-label={`Cell ${idx + 1}: ${cell || 'empty'}`}
              className={`flex aspect-square cursor-pointer items-center justify-center rounded-2xl border-2 text-4xl font-extrabold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE07D] ${
                isWinning
                  ? 'border-[#FFE07D] bg-[#FFE07D]/20 scale-[1.03]'
                  : 'border-[#4D5A92] bg-[#292F59] hover:border-[#78C7F5] hover:bg-[#323A6B]'
              }`}
            >
              {cell === 'X' && (
                <span className="font-display text-[#B89CFF] drop-shadow-[0_0_8px_rgba(184,156,255,0.6)]">
                  X
                </span>
              )}
              {cell === 'O' && (
                <span className="font-display text-[#FF9DB8] drop-shadow-[0_0_8px_rgba(255,157,184,0.6)]">
                  O
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scoreboard */}
      <div className="grid w-full max-w-[300px] grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-[#F3EEFF] py-2">
          <p className="text-[0.68rem] font-bold uppercase text-[#5E37A6]">X Wins</p>
          <p className="font-display text-lg font-bold text-[#1E1B3A]">{tally.X}</p>
        </div>
        <div className="rounded-xl bg-[#F3F4F8] py-2">
          <p className="text-[0.68rem] font-bold uppercase text-[#5A5E7A]">Draws</p>
          <p className="font-display text-lg font-bold text-[#1E1B3A]">{tally.draws}</p>
        </div>
        <div className="rounded-xl bg-[#FFEAF0] py-2">
          <p className="text-[0.68rem] font-bold uppercase text-[#B53D62]">
            {mode === 'bot' ? 'Bot (O)' : 'O Wins'}
          </p>
          <p className="font-display text-lg font-bold text-[#1E1B3A]">{tally.O}</p>
        </div>
      </div>
    </div>
  );
}
