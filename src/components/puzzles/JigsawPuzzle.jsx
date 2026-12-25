import React, { useState } from 'react';
import { RotateCcw, Eye, Sparkles } from 'lucide-react';
import StoryCover from '../StoryCover';

const PICTURES = [
  { id: 'island', label: 'Island Cove' },
  { id: 'treehouse', label: 'Secret Treehouse' },
  { id: 'cloudship', label: 'Cloud Kingdom' },
];

function createShuffledTiles() {
  const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  do {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  } while (arr.every((v, i) => v === i));
  return arr;
}

export default function JigsawPuzzle() {
  const [picIdx, setPicIdx] = useState(0);
  const [tiles, setTiles] = useState(() => createShuffledTiles());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  const picture = PICTURES[picIdx];
  const isSolved = tiles.every((tileVal, slotIdx) => tileVal === slotIdx);

  function handleSlotClick(slotIdx) {
    if (isSolved) return;
    if (selectedSlot === null) {
      setSelectedSlot(slotIdx);
      return;
    }
    if (selectedSlot === slotIdx) {
      setSelectedSlot(null);
      return;
    }
    const next = [...tiles];
    [next[selectedSlot], next[slotIdx]] = [next[slotIdx], next[selectedSlot]];
    setTiles(next);
    setMoves((m) => m + 1);
    setSelectedSlot(null);
  }

  function handleShuffle(newPicIdx = picIdx) {
    setPicIdx(newPicIdx);
    setTiles(createShuffledTiles());
    setSelectedSlot(null);
    setMoves(0);
  }

  const correctCount = tiles.filter((val, idx) => val === idx).length;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Top Bar */}
      <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PICTURES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleShuffle(idx)}
              className={`cursor-pointer rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                idx === picIdx
                  ? 'border-[#45BE86] bg-[#E9FBF2] text-[#18764C]'
                  : 'border-[#DFDBE9] bg-white text-[#504A70] hover:bg-[#F7F4FC]'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowPreview((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <Eye className="h-3.5 w-3.5" />
            {showPreview ? 'Hide' : 'Peek'}
          </button>
          <button
            type="button"
            onClick={() => handleShuffle()}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#DFDBE9] bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E1B3A] hover:bg-[#F7F4FC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-2 text-xs font-extrabold">
        <span className="rounded-xl bg-[#E9FBF2] px-3 py-1 text-[#18764C]">
          Placed: {correctCount}/9
        </span>
        <span className="rounded-xl bg-[#F3EEFF] px-3 py-1 text-[#5B359F]">
          Swaps: {moves}
        </span>
      </div>

      {/* Optional Reference Peek */}
      {showPreview && (
        <div className="w-full max-w-[260px] overflow-hidden rounded-xl border-2 border-[#AEE5C9] shadow-sm">
          <StoryCover coverId={picture.id} className="block w-full" />
        </div>
      )}

      {/* 3x3 Swappable Picture Tile Grid */}
      <div
        className="grid w-full max-w-[440px] grid-cols-3 gap-1.5 rounded-2xl border-2 border-[#AEE5C9] bg-[#E9FBF2] p-2 shadow-inner"
        aria-label="Jigsaw puzzle tiles"
      >
        {tiles.map((tileVal, slotIdx) => {
          const isSelected = selectedSlot === slotIdx;
          const isRightSpot = tileVal === slotIdx;
          const origRow = Math.floor(tileVal / 3);
          const origCol = tileVal % 3;

          return (
            <button
              key={slotIdx}
              type="button"
              onClick={() => handleSlotClick(slotIdx)}
              aria-label={`Tile slot ${slotIdx + 1}`}
              className={`relative aspect-[16/9] cursor-pointer overflow-hidden rounded-lg border-2 transition-all focus:outline-none ${
                isSelected
                  ? 'scale-[0.96] border-[#1E1B3A] ring-2 ring-[#9B6BE8]'
                  : isRightSpot
                    ? 'border-[#45BE86]'
                    : 'border-white hover:border-[#F5B229]'
              }`}
            >
              {/* Render matching slice of SVG cover */}
              <div
                className="pointer-events-none absolute top-0 left-0 h-[300%] w-[300%]"
                style={{
                  transform: `translate(-${origCol * 33.3333}%, -${origRow * 33.3333}%)`,
                }}
              >
                <StoryCover coverId={picture.id} className="h-full w-full" />
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-center text-xs font-semibold text-[#6E6890]">
        Tap any two tiles to swap them! Green borders mark pieces in the right spot.
      </p>

      {isSolved && (
        <div className="flex w-full max-w-[440px] flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#B4E7BA] bg-[#ECFBED] px-4 py-3">
          <p className="flex items-center gap-1.5 text-sm font-extrabold text-[#1E1B3A]">
            <Sparkles className="h-4 w-4 text-[#54BF6A]" />
            Picture completed in {moves} swaps!
          </p>
          <button
            type="button"
            onClick={() => handleShuffle((picIdx + 1) % PICTURES.length)}
            className="surprise-btn cursor-pointer rounded-xl px-4 py-1.5 text-xs font-bold text-[#1E1B3A]"
          >
            Next Picture
          </button>
        </div>
      )}
    </div>
  );
}
