import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function GameModal({ game, onClose, children }) {
  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape') onClose();
    }
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B3A]/50 p-3 backdrop-blur-[3px] sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-3xl border-2 border-[#E4DDF5] bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#F0EDF7] bg-[#FCFBFF] px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="game-modal-title" className="font-display text-xl font-bold text-[#1E1B3A] sm:text-2xl">
              {game.title}
            </h2>
            <span className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold ${game.badgeClass}`}>
              {game.tag}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close game"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E0EE] bg-white text-[#433E63] transition-colors hover:bg-[#FFF0EC] hover:text-[#B8462A]"
          >
            <X className="h-4.5 w-4.5" strokeWidth={2.4} />
          </button>
        </div>

        {/* Thin pastel rainbow divider */}
        <div className="pastel-rainbow-bar h-[2.5px] w-full shrink-0" aria-hidden="true" />

        {/* Playable Area */}
        <div className="overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">{children}</div>
      </div>
    </div>
  );
}
