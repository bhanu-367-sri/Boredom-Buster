import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Trash2, Download, Paintbrush, Undo2 } from 'lucide-react';

const PALETTE = [
  '#1E1B3A',
  '#FF6E66',
  '#FF9E6B',
  '#FFD35C',
  '#63C97A',
  '#3FC0B4',
  '#5B9FEF',
  '#9B6BE8',
  '#FF8FAB',
  '#A6744E',
];

const BRUSH_SIZES = [
  { id: 'sm', label: 'S', size: 4 },
  { id: 'md', label: 'M', size: 9 },
  { id: 'lg', label: 'L', size: 16 },
  { id: 'xl', label: 'XL', size: 26 },
];

export default function PaintGame() {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const historyRef = useRef([]);

  const [color, setColor] = useState('#5B9FEF');
  const [brushSize, setBrushSize] = useState(9);
  const [isEraser, setIsEraser] = useState(false);

  // Initialize crisp white canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    historyRef.current = [ctx.getImageData(0, 0, canvas.width, canvas.height)];
  }, []);

  function getPoint(e) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    const pt = getPoint(e);
    drawingRef.current = true;
    lastPointRef.current = pt;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = isEraser ? '#FFFFFF' : color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();
  }

  function handlePointerMove(e) {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pt = getPoint(e);
    const prev = lastPointRef.current || pt;

    ctx.strokeStyle = isEraser ? '#FFFFFF' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
  }

  function handlePointerUp() {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    if (historyRef.current.length > 20) historyRef.current.shift();
  }

  function handleUndo() {
    const canvas = canvasRef.current;
    if (!canvas || historyRef.current.length <= 1) return;
    historyRef.current.pop();
    const ctx = canvas.getContext('2d');
    ctx.putImageData(historyRef.current[historyRef.current.length - 1], 0, 0);
  }

  function handleClear() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  }

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'boredom-buster-painting.png';
    link.href = url;
    link.click();
  }

  return (
    <div className="flex flex-col gap-3.5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#E7E3F1] bg-[#FAF8FF] p-3">
        {/* Color Swatches */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Color palette">
          {PALETTE.map((swatch) => {
            const active = !isEraser && color === swatch;
            return (
              <button
                key={swatch}
                type="button"
                onClick={() => {
                  setColor(swatch);
                  setIsEraser(false);
                }}
                aria-label={`Select color ${swatch}`}
                aria-pressed={active}
                className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                  active ? 'scale-110 border-[#1E1B3A] ring-2 ring-[#1E1B3A]/20' : 'border-white shadow-xs'
                }`}
                style={{ backgroundColor: swatch }}
              />
            );
          })}
        </div>

        {/* Brush Sizes & Tools */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 rounded-xl border border-[#E4E0EE] bg-white p-1">
            {BRUSH_SIZES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBrushSize(b.size)}
                aria-pressed={brushSize === b.size}
                className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-extrabold transition-colors ${
                  brushSize === b.size
                    ? 'bg-[#1E1B3A] text-white'
                    : 'text-[#555075] hover:bg-[#F3EEFF]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsEraser(false)}
            aria-pressed={!isEraser}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
              !isEraser
                ? 'border-[#45BE86] bg-[#E9FBF2] text-[#18764C]'
                : 'border-[#DFDBE9] bg-white text-[#4A446B] hover:bg-[#F7F4FC]'
            }`}
          >
            <Paintbrush className="h-3.5 w-3.5" />
            Brush
          </button>

          <button
            type="button"
            onClick={() => setIsEraser(true)}
            aria-pressed={isEraser}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
              isEraser
                ? 'border-[#F58262] bg-[#FFF0EC] text-[#B8462A]'
                : 'border-[#DFDBE9] bg-white text-[#4A446B] hover:bg-[#F7F4FC]'
            }`}
          >
            <Eraser className="h-3.5 w-3.5" />
            Eraser
          </button>

          <button
            type="button"
            onClick={handleUndo}
            aria-label="Undo last stroke"
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#4A446B] hover:bg-[#F7F4FC]"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#B8462A] hover:bg-[#FFF0EC]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="surprise-btn inline-flex cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            <Download className="h-3.5 w-3.5" />
            Save
          </button>
        </div>
      </div>

      {/* Drawing Canvas */}
      <div className="overflow-hidden rounded-2xl border-2 border-[#D9E8E4] bg-white shadow-inner">
        <canvas
          ref={canvasRef}
          width={680}
          height={380}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          aria-label="Drawing canvas"
          className="block aspect-[17/9.5] w-full cursor-crosshair touch-none"
        />
      </div>
    </div>
  );
}
