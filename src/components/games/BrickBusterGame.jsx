import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, RotateCcw, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const W = 440;
const H = 340;
const ROWS = 4;
const COLS = 7;
const BRICK_W = 54;
const BRICK_H = 18;
const BRICK_GAP = 6;
const BRICK_TOP = 38;
const BRICK_LEFT = (W - (COLS * BRICK_W + (COLS - 1) * BRICK_GAP)) / 2;
const ROW_COLORS = ['#7BC8FF', '#8EE6D4', '#C4B0FF', '#FFB3C6'];
const PADDLE_W = 86;
const PADDLE_H = 12;
const BALL_R = 7;

function createBricks() {
  const list = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      list.push({
        x: BRICK_LEFT + c * (BRICK_W + BRICK_GAP),
        y: BRICK_TOP + r * (BRICK_H + BRICK_GAP),
        color: ROW_COLORS[r],
        alive: true,
      });
    }
  }
  return list;
}

export default function BrickBusterGame({ onScoreUpdate }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const stateRef = useRef({
    paddleX: (W - PADDLE_W) / 2,
    ballX: W / 2,
    ballY: H - 52,
    vx: 3.1,
    vy: -3.4,
    bricks: createBricks(),
    score: 0,
    lives: 3,
    leftHeld: false,
    rightHeld: false,
  });

  const [status, setStatus] = useState('idle'); // idle | playing | won | over
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [best, setBest] = useState(() => loadHighScores()['brick-buster'] || 0);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const st = stateRef.current;

    // Dark violet gradient background
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1D1A3B');
    grad.addColorStop(1, '#33295E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Bricks
    for (const b of st.bricks) {
      if (!b.alive) continue;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, BRICK_W, BRICK_H, 5);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.beginPath();
      ctx.roundRect(b.x + 3, b.y + 2, BRICK_W - 6, 4, 2);
      ctx.fill();
    }

    // Paddle
    ctx.fillStyle = '#7DE5FF';
    ctx.beginPath();
    ctx.roundRect(st.paddleX, H - 28, PADDLE_W, PADDLE_H, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(st.paddleX + 12, H - 25, PADDLE_W - 24, 4, 2);
    ctx.fill();

    // Glowing ball
    ctx.fillStyle = 'rgba(255,230,132,0.32)';
    ctx.beginPath();
    ctx.arc(st.ballX, st.ballY, BALL_R * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7C4';
    ctx.beginPath();
    ctx.arc(st.ballX, st.ballY, BALL_R, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const resetGame = useCallback(
    (autoStart = true) => {
      stateRef.current = {
        paddleX: (W - PADDLE_W) / 2,
        ballX: W / 2,
        ballY: H - 52,
        vx: (Math.random() > 0.5 ? 1 : -1) * 3.1,
        vy: -3.5,
        bricks: createBricks(),
        score: 0,
        lives: 3,
        leftHeld: false,
        rightHeld: false,
      };
      setScore(0);
      setLives(3);
      setStatus(autoStart ? 'playing' : 'idle');
      drawFrame();
    },
    [drawFrame]
  );

  useEffect(() => {
    drawFrame();
  }, [drawFrame]);

  // Animation loop
  useEffect(() => {
    if (status !== 'playing') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    function step() {
      const st = stateRef.current;

      // Keyboard paddle move
      if (st.leftHeld) st.paddleX = Math.max(8, st.paddleX - 6.2);
      if (st.rightHeld) st.paddleX = Math.min(W - PADDLE_W - 8, st.paddleX + 6.2);

      st.ballX += st.vx;
      st.ballY += st.vy;

      // Side walls
      if (st.ballX - BALL_R < 4) {
        st.ballX = 4 + BALL_R;
        st.vx = Math.abs(st.vx);
      } else if (st.ballX + BALL_R > W - 4) {
        st.ballX = W - 4 - BALL_R;
        st.vx = -Math.abs(st.vx);
      }

      // Top wall
      if (st.ballY - BALL_R < 4) {
        st.ballY = 4 + BALL_R;
        st.vy = Math.abs(st.vy);
      }

      // Paddle bounce
      const paddleTop = H - 28;
      if (
        st.vy > 0 &&
        st.ballY + BALL_R >= paddleTop &&
        st.ballY - BALL_R <= paddleTop + PADDLE_H &&
        st.ballX >= st.paddleX - 4 &&
        st.ballX <= st.paddleX + PADDLE_W + 4
      ) {
        const hitPos = (st.ballX - (st.paddleX + PADDLE_W / 2)) / (PADDLE_W / 2);
        st.vx = hitPos * 4.4;
        st.vy = -Math.max(3.2, Math.abs(st.vy));
        st.ballY = paddleTop - BALL_R;
      }

      // Brick collisions
      let aliveCount = 0;
      for (const b of st.bricks) {
        if (!b.alive) continue;
        aliveCount++;
        if (
          st.ballX + BALL_R > b.x &&
          st.ballX - BALL_R < b.x + BRICK_W &&
          st.ballY + BALL_R > b.y &&
          st.ballY - BALL_R < b.y + BRICK_H
        ) {
          b.alive = false;
          aliveCount--;
          st.vy = -st.vy;
          st.score += 10;
          setScore(st.score);
          const { scores, isNewBest } = saveHighScore('brick-buster', st.score, 'max');
          if (isNewBest) {
            setBest(scores['brick-buster']);
            onScoreUpdate?.(scores);
          }
          break;
        }
      }

      if (aliveCount === 0) {
        setStatus('won');
        drawFrame();
        return;
      }

      // Bottom out
      if (st.ballY - BALL_R > H) {
        st.lives -= 1;
        setLives(st.lives);
        if (st.lives <= 0) {
          setStatus('over');
          drawFrame();
          return;
        }
        st.ballX = st.paddleX + PADDLE_W / 2;
        st.ballY = H - 52;
        st.vx = (Math.random() > 0.5 ? 1 : -1) * 3.1;
        st.vy = -3.4;
      }

      drawFrame();
      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [status, drawFrame, onScoreUpdate]);

  // Keyboard controls
  useEffect(() => {
    function onDown(e) {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        stateRef.current.leftHeld = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        stateRef.current.rightHeld = true;
      }
    }
    function onUp(e) {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        stateRef.current.leftHeld = false;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        stateRef.current.rightHeld = false;
      }
    }
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  function handlePointerMove(e) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * W;
    stateRef.current.paddleX = Math.max(8, Math.min(W - PADDLE_W - 8, relX - PADDLE_W / 2));
    if (status === 'idle') drawFrame();
  }

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* Status Bar */}
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#FFF0EC] px-3 py-1.5 text-xs font-extrabold text-[#B8462A]">
            Score: {score}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-xs font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
          <span className="inline-flex items-center gap-1 rounded-xl bg-[#FFEAF0] px-2.5 py-1.5 text-xs font-extrabold text-[#B8325A]">
            {Array.from({ length: Math.max(0, lives) }).map((_, idx) => (
              <Heart key={idx} className="h-3.5 w-3.5 fill-[#FF6B8A] text-[#FF6B8A]" />
            ))}
          </span>
        </div>

        <button
          type="button"
          onClick={() => resetGame(true)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restart
        </button>
      </div>

      {/* Canvas */}
      <div className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border-2 border-[#7E6AE0] bg-[#1D1A3B] shadow-md">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          aria-label="Brick Buster arcade board"
          className="block w-full touch-none"
        />

        {status === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1D1A3B]/60 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">Ready to Bust Bricks?</p>
            <p className="mt-1 text-xs font-semibold text-white/85">
              Drag, tap buttons, or use Left/Right arrow keys.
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

        {(status === 'won' || status === 'over') && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1D1A3B]/70 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">
              {status === 'won' ? 'Brick Wall Cleared! 🎉' : 'Out of Lives!'}
            </p>
            <p className="mt-1 text-sm font-bold text-[#FFE694]">Score: {score}</p>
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

      {/* Mobile Paddle Controls */}
      <div className="flex items-center gap-4 sm:hidden">
        <button
          type="button"
          onPointerDown={() => (stateRef.current.leftHeld = true)}
          onPointerUp={() => (stateRef.current.leftHeld = false)}
          onPointerLeave={() => (stateRef.current.leftHeld = false)}
          aria-label="Move paddle left"
          className="flex h-12 w-16 items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E6DCFC]"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onPointerDown={() => (stateRef.current.rightHeld = true)}
          onPointerUp={() => (stateRef.current.rightHeld = false)}
          onPointerLeave={() => (stateRef.current.rightHeld = false)}
          aria-label="Move paddle right"
          className="flex h-12 w-16 items-center justify-center rounded-xl border border-[#DFDBE9] bg-[#F8F6FC] text-[#1E1B3A] active:bg-[#E6DCFC]"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
