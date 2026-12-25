import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Play, RotateCcw, Pause } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const GRID_SIZE = 16;
const CELL = 22;
const CANVAS_PX = GRID_SIZE * CELL; // 352

const INITIAL_SNAKE = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
  { x: 6, y: 8 },
];

function spawnApple(snake) {
  let candidate;
  do {
    candidate = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some((seg) => seg.x === candidate.x && seg.y === candidate.y));
  return candidate;
}

export default function SnakeGame({ onScoreUpdate }) {
  const canvasRef = useRef(null);
  const snakeRef = useRef(INITIAL_SNAKE.map((s) => ({ ...s })));
  const dirRef = useRef({ x: 1, y: 0 });
  const nextDirRef = useRef({ x: 1, y: 0 });
  const appleRef = useRef({ x: 12, y: 8 });
  const scoreRef = useRef(0);

  const [status, setStatus] = useState('idle'); // idle | playing | paused | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => loadHighScores().snake || 0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Warm cream checkered board
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FFF7E8' : '#F4E4CB';
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
      }
    }

    // Apple
    const apple = appleRef.current;
    const ax = apple.x * CELL + CELL / 2;
    const ay = apple.y * CELL + CELL / 2;
    ctx.strokeStyle = '#529947';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax, ay - 7);
    ctx.quadraticCurveTo(ax + 3, ay - 11, ax + 6, ay - 9);
    ctx.stroke();

    ctx.fillStyle = '#FF6E66';
    ctx.beginPath();
    ctx.arc(ax, ay + 1, CELL * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFB5B0';
    ctx.beginPath();
    ctx.arc(ax - 2.5, ay - 1.5, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Snake body & head
    const snake = snakeRef.current;
    snake.forEach((seg, idx) => {
      const px = seg.x * CELL + 2;
      const py = seg.y * CELL + 2;
      const size = CELL - 4;
      ctx.fillStyle = idx === 0 ? '#69C455' : idx % 2 === 0 ? '#82D46A' : '#76CA5E';
      ctx.beginPath();
      ctx.roundRect(px, py, size, size, idx === 0 ? 7 : 6);
      ctx.fill();

      ctx.strokeStyle = '#3B803C';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (idx === 0) {
        const d = dirRef.current;
        const cx = seg.x * CELL + CELL / 2;
        const cy = seg.y * CELL + CELL / 2;
        const ex1 = cx + d.x * 4 - d.y * 4;
        const ey1 = cy + d.y * 4 + d.x * 4;
        const ex2 = cx + d.x * 4 + d.y * 4;
        const ey2 = cy + d.y * 4 - d.x * 4;

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex1, ey1, 2.7, 0, Math.PI * 2);
        ctx.arc(ex2, ey2, 2.7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#1E1B3A';
        ctx.beginPath();
        ctx.arc(ex1 + d.x * 0.9, ey1 + d.y * 0.9, 1.3, 0, Math.PI * 2);
        ctx.arc(ex2 + d.x * 0.9, ey2 + d.y * 0.9, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }, []);

  const resetGame = useCallback(
    (autoStart = true) => {
      const fresh = INITIAL_SNAKE.map((s) => ({ ...s }));
      snakeRef.current = fresh;
      dirRef.current = { x: 1, y: 0 };
      nextDirRef.current = { x: 1, y: 0 };
      appleRef.current = spawnApple(fresh);
      scoreRef.current = 0;
      setScore(0);
      setStatus(autoStart ? 'playing' : 'idle');
      draw();
    },
    [draw]
  );

  const changeDirection = useCallback((nx, ny) => {
    const cur = dirRef.current;
    if (nx === -cur.x && ny === -cur.y) return; // prevent 180 turn
    nextDirRef.current = { x: nx, y: ny };
    setStatus((prev) => (prev === 'idle' ? 'playing' : prev));
  }, []);

  // Draw initial board
  useEffect(() => {
    draw();
  }, [draw]);

  // Game tick loop
  useEffect(() => {
    if (status !== 'playing') return;

    const speed = Math.max(90, 155 - Math.floor(scoreRef.current / 30) * 8);
    const interval = setInterval(() => {
      const snake = [...snakeRef.current];
      const nextDir = nextDirRef.current;
      dirRef.current = nextDir;

      const head = {
        x: snake[0].x + nextDir.x,
        y: snake[0].y + nextDir.y,
      };

      // Wall or self collision
      const hitWall = head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE;
      const hitSelf = snake.some((s) => s.x === head.x && s.y === head.y);

      if (hitWall || hitSelf) {
        setStatus('over');
        const { scores } = saveHighScore('snake', scoreRef.current, 'max');
        setBest(scores.snake);
        onScoreUpdate?.(scores);
        return;
      }

      snake.unshift(head);

      if (head.x === appleRef.current.x && head.y === appleRef.current.y) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        if (scoreRef.current > best) {
          const { scores } = saveHighScore('snake', scoreRef.current, 'max');
          setBest(scores.snake);
          onScoreUpdate?.(scores);
        }
        appleRef.current = spawnApple(snake);
      } else {
        snake.pop();
      }

      snakeRef.current = snake;
      draw();
    }, speed);

    return () => clearInterval(interval);
  }, [status, draw, best, onScoreUpdate]);

  // Keyboard controls
  useEffect(() => {
    function handleKey(e) {
      const map = {
        ArrowUp: [0, -1],
        KeyW: [0, -1],
        ArrowDown: [0, 1],
        KeyS: [0, 1],
        ArrowLeft: [-1, 0],
        KeyA: [-1, 0],
        ArrowRight: [1, 0],
        KeyD: [1, 0],
      };
      if (map[e.code]) {
        e.preventDefault();
        changeDirection(map[e.code][0], map[e.code][1]);
      } else if (e.code === 'Space' && (status === 'playing' || status === 'paused')) {
        e.preventDefault();
        setStatus((s) => (s === 'playing' ? 'paused' : 'playing'));
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [changeDirection, status]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Live Scoreboard */}
      <div className="flex w-full max-w-[368px] items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FFF0EC] px-3 py-1.5 text-sm font-extrabold text-[#B8462A]">
            Score: {score}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(status === 'playing' || status === 'paused') && (
            <button
              type="button"
              onClick={() => setStatus((s) => (s === 'playing' ? 'paused' : 'playing'))}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
            >
              {status === 'playing' ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {status === 'playing' ? 'Pause' : 'Resume'}
            </button>
          )}
          <button
            type="button"
            onClick={() => resetGame(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </button>
        </div>
      </div>

      {/* Canvas Wrapper */}
      <div className="relative w-full max-w-[368px] overflow-hidden rounded-2xl border-[4px] border-[#322C54] bg-[#FFF7E8] shadow-md">
        <canvas
          ref={canvasRef}
          width={CANVAS_PX}
          height={CANVAS_PX}
          aria-label="Snake game board"
          className="block aspect-square w-full"
        />

        {status === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/45 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white drop-shadow">Ready to Slither?</p>
            <p className="mt-1 text-xs font-semibold text-white/90">
              Use Arrow keys, WASD, or the buttons below.
            </p>
            <button
              type="button"
              onClick={() => setStatus('playing')}
              className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <Play className="h-4 w-4" />
              Start Game
            </button>
          </div>
        )}

        {status === 'paused' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/45 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">Paused</p>
            <button
              type="button"
              onClick={() => setStatus('playing')}
              className="surprise-btn mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              <Play className="h-4 w-4" />
              Resume
            </button>
          </div>
        )}

        {status === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/60 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">Game Over!</p>
            <p className="mt-1 text-sm font-bold text-[#FFE694]">Final Score: {score}</p>
            <button
              type="button"
              onClick={() => resetGame(true)}
              className="surprise-btn mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* On-screen Mobile / Touch D-Pad */}
      <div className="flex flex-col items-center gap-1.5" aria-label="Snake directional controls">
        <button
          type="button"
          onClick={() => changeDirection(0, -1)}
          aria-label="Move up"
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] shadow-2xs active:scale-95 active:bg-[#E6DCFC]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => changeDirection(-1, 0)}
            aria-label="Move left"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] shadow-2xs active:scale-95 active:bg-[#E6DCFC]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection(0, 1)}
            aria-label="Move down"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] shadow-2xs active:scale-95 active:bg-[#E6DCFC]"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => changeDirection(1, 0)}
            aria-label="Move right"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] shadow-2xs active:scale-95 active:bg-[#E6DCFC]"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
