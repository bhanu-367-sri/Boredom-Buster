import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, RotateCcw, ArrowUp } from 'lucide-react';
import { loadHighScores, saveHighScore } from '../../utils/scores';

const W = 460;
const H = 220;
const GROUND_Y = 178;
const DINO_X = 64;
const DINO_W = 32;
const DINO_H = 38;
const GRAVITY = 0.65;
const JUMP_VY = -11.5;

export default function EndlessJumpGame({ onScoreUpdate }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const stRef = useRef({
    dinoY: GROUND_Y - DINO_H,
    vy: 0,
    obstacles: [],
    spawnTimer: 70,
    speed: 4.5,
    score: 0,
    clouds: [
      { x: 110, y: 42 },
      { x: 310, y: 62 },
    ],
  });

  const [status, setStatus] = useState('idle'); // idle | playing | over
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => loadHighScores()['endless-jump'] || 0);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const st = stRef.current;

    // Pastel sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#D7F6EE');
    sky.addColorStop(1, '#FFF9E8');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Sun
    ctx.fillStyle = '#FFE07D';
    ctx.beginPath();
    ctx.arc(W - 58, 42, 18, 0, Math.PI * 2);
    ctx.fill();

    // Clouds
    ctx.fillStyle = '#FFFFFF';
    for (const cl of st.clouds) {
      ctx.beginPath();
      ctx.arc(cl.x, cl.y, 13, 0, Math.PI * 2);
      ctx.arc(cl.x + 14, cl.y - 4, 15, 0, Math.PI * 2);
      ctx.arc(cl.x + 30, cl.y, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ground
    ctx.fillStyle = '#B8E6CB';
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.strokeStyle = '#368E68';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(W, GROUND_Y);
    ctx.stroke();

    // Cute pastel dino
    const dy = st.dinoY;
    ctx.fillStyle = '#52CF95';
    ctx.strokeStyle = '#1E1B3A';
    ctx.lineWidth = 2;
    // Tail
    ctx.beginPath();
    ctx.moveTo(DINO_X, dy + 22);
    ctx.lineTo(DINO_X - 14, dy + 14);
    ctx.lineTo(DINO_X - 8, dy + 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Body
    ctx.beginPath();
    ctx.roundRect(DINO_X, dy + 12, 26, 22, 8);
    ctx.fill();
    ctx.stroke();
    // Head
    ctx.beginPath();
    ctx.roundRect(DINO_X + 12, dy, 22, 18, 6);
    ctx.fill();
    ctx.stroke();
    // Eye
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(DINO_X + 25, dy + 7, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E1B3A';
    ctx.beginPath();
    ctx.arc(DINO_X + 26, dy + 7, 1.3, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.fillStyle = '#39A875';
    ctx.beginPath();
    ctx.roundRect(DINO_X + 4, dy + 32, 6, 8, 2);
    ctx.roundRect(DINO_X + 16, dy + 32, 6, 8, 2);
    ctx.fill();

    // Cacti obstacles
    for (const obs of st.obstacles) {
      ctx.fillStyle = '#68BA7B';
      ctx.strokeStyle = '#1E1B3A';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(obs.x, GROUND_Y - obs.h, obs.w, obs.h, 5);
      ctx.fill();
      ctx.stroke();

      // Tiny cactus arm
      if (obs.h > 28) {
        ctx.fillStyle = '#68BA7B';
        ctx.beginPath();
        ctx.roundRect(obs.x - 5, GROUND_Y - obs.h + 10, 7, 5, 2);
        ctx.roundRect(obs.x + obs.w - 2, GROUND_Y - obs.h + 14, 7, 5, 2);
        ctx.fill();
      }
    }
  }, []);

  const triggerJump = useCallback(() => {
    const st = stRef.current;
    if (status === 'idle') {
      setStatus('playing');
      st.vy = JUMP_VY;
      return;
    }
    if (status === 'over') return;
    if (st.dinoY >= GROUND_Y - DINO_H - 2) {
      st.vy = JUMP_VY;
    }
  }, [status]);

  const restart = useCallback(() => {
    stRef.current = {
      dinoY: GROUND_Y - DINO_H,
      vy: 0,
      obstacles: [],
      spawnTimer: 65,
      speed: 4.5,
      score: 0,
      clouds: [
        { x: 110, y: 42 },
        { x: 310, y: 62 },
      ],
    };
    setScore(0);
    setStatus('playing');
    drawFrame();
  }, [drawFrame]);

  useEffect(() => {
    drawFrame();
  }, [drawFrame]);

  useEffect(() => {
    if (status !== 'playing') {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    function tick() {
      const st = stRef.current;
      // Dino physics
      st.vy += GRAVITY;
      st.dinoY += st.vy;
      if (st.dinoY >= GROUND_Y - DINO_H) {
        st.dinoY = GROUND_Y - DINO_H;
        st.vy = 0;
      }

      // Clouds
      for (const cl of st.clouds) {
        cl.x -= 0.7;
        if (cl.x < -50) cl.x = W + 30;
      }

      // Obstacles
      st.spawnTimer -= 1;
      if (st.spawnTimer <= 0) {
        const h = Math.random() > 0.45 ? 36 : 26;
        const w = Math.random() > 0.6 ? 20 : 14;
        st.obstacles.push({ x: W + 20, w, h });
        st.spawnTimer = Math.max(46, Math.floor(78 - st.score * 0.25) + Math.floor(Math.random() * 28));
      }

      st.obstacles = st.obstacles
        .map((obs) => ({ ...obs, x: obs.x - st.speed }))
        .filter((obs) => obs.x + obs.w > -20);

      // Collision check (generous hitbox for fun!)
      const dLeft = DINO_X + 4;
      const dRight = DINO_X + DINO_W - 4;
      const dBottom = st.dinoY + DINO_H - 3;

      for (const obs of st.obstacles) {
        const oTop = GROUND_Y - obs.h + 4;
        if (dRight > obs.x + 2 && dLeft < obs.x + obs.w - 2 && dBottom > oTop) {
          setStatus('over');
          const finalPts = Math.floor(st.score);
          const { scores } = saveHighScore('endless-jump', finalPts, 'max');
          setBest(scores['endless-jump']);
          onScoreUpdate?.(scores);
          drawFrame();
          return;
        }
      }

      // Score & gentle speed ramp
      st.score += 0.14;
      st.speed = Math.min(8.5, 4.5 + st.score * 0.015);
      const rounded = Math.floor(st.score);
      if (rounded !== score) setScore(rounded);

      drawFrame();
      rafRef.current = requestAnimationFrame(tick);
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [status, drawFrame, score, onScoreUpdate]);

  useEffect(() => {
    function onKey(e) {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (status === 'over') restart();
        else triggerJump();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [triggerJump, restart, status]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex w-full max-w-[460px] flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[#E9FBF2] px-3 py-1.5 text-sm font-extrabold text-[#18764C]">
            Score: {score}
          </span>
          <span className="rounded-xl bg-[#F0F1FF] px-3 py-1.5 text-sm font-extrabold text-[#353FA3]">
            Best: {best}
          </span>
        </div>

        <button
          type="button"
          onClick={restart}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-3 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restart
        </button>
      </div>

      {/* Canvas */}
      <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl border-2 border-[#A8E2DA] bg-[#D7F6EE] shadow-md">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onClick={triggerJump}
          aria-label="Dino jump runner canvas"
          className="block w-full cursor-pointer touch-none"
        />

        {status === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/40 p-4 text-center backdrop-blur-[1.5px]">
            <p className="font-display text-2xl font-bold text-white drop-shadow">Ready to Run?</p>
            <p className="mt-1 text-xs font-semibold text-white/90">
              Press Space, Arrow Up, or tap Jump to leap over cacti!
            </p>
            <button
              type="button"
              onClick={triggerJump}
              className="surprise-btn mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              <Play className="h-4 w-4" />
              Start Run
            </button>
          </div>
        )}

        {status === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1E1B3A]/55 p-4 text-center backdrop-blur-[2px]">
            <p className="font-display text-2xl font-bold text-white">Oops! Cactus Hit</p>
            <p className="mt-1 text-sm font-bold text-[#FFE694]">Score: {score}</p>
            <button
              type="button"
              onClick={restart}
              className="surprise-btn mt-3 inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              <RotateCcw className="h-4 w-4" />
              Run Again
            </button>
          </div>
        )}
      </div>

      {/* Big Friendly Jump Button */}
      <button
        type="button"
        onClick={status === 'over' ? restart : triggerJump}
        className="inline-flex w-full max-w-[220px] cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#368E68] bg-[#45BE86] px-6 py-3 text-base font-extrabold text-white shadow-sm active:scale-95"
      >
        <ArrowUp className="h-5 w-5" strokeWidth={2.8} />
        Jump!
      </button>
    </div>
  );
}
