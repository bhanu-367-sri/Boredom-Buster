import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Play, Calendar, Timer, Trophy, Check, X } from 'lucide-react';
import SudokuCardPreview from '../components/SudokuCardPreview';
import SudokuBoard from '../components/SudokuBoard';
import {
  SparkleAccentsLeft,
  SparkleAccentsRight,
  SudokuHeadingIcon,
} from '../components/Illustrations';
import { SUDOKU_LEVELS, loadSudokuStats, formatTime } from '../utils/sudoku';

export default function SudokuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const levelParam = searchParams.get('level');
  const [activeMode, setActiveMode] = useState(levelParam || null);
  const [trophyOpen, setTrophyOpen] = useState(() => searchParams.get('view') === 'trophy');
  const [stats, setStats] = useState(() => loadSudokuStats());

  useEffect(() => {
    const lvl = searchParams.get('level');
    if (lvl) setActiveMode(lvl);
    if (searchParams.get('view') === 'trophy') setTrophyOpen(true);
  }, [searchParams]);

  function launchMode(mode) {
    setActiveMode(mode);
    setSearchParams({ level: mode }, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToLevels() {
    setActiveMode(null);
    setSearchParams({}, { replace: true });
  }

  function closeTrophy() {
    setTrophyOpen(false);
    if (searchParams.get('view') === 'trophy') {
      const next = new URLSearchParams(searchParams);
      next.delete('view');
      setSearchParams(next, { replace: true });
    }
  }

  const totalSolved =
    (stats.easy?.solved || 0) +
    (stats.medium?.solved || 0) +
    (stats.hard?.solved || 0) +
    (stats.daily?.solved || 0);

  return (
    <main className="min-h-[calc(100vh-68px)] bg-white pb-16 pt-5 sm:pt-6">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-[#6A648A] sm:text-sm">
          <Link to="/" className="transition-colors hover:text-[#1E1B3A]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A59EC0]" aria-hidden="true" />
          <span className="text-[#1E1B3A]" aria-current="page">
            Sudoku
          </span>
        </nav>

        {/* Hero Heading */}
        <section className="mt-4 flex flex-col items-center text-center sm:mt-5">
          <div className="relative inline-flex items-center justify-center">
            <SparkleAccentsLeft className="animate-float-slow pointer-events-none -mr-1 h-12 w-9 shrink-0 sm:h-16 sm:w-12" />

            <h1 className="relative inline-flex items-center gap-2 font-display text-[1.95rem] font-bold leading-none sm:text-[2.7rem] lg:text-[2.9rem]">
              <span className="relative">
                <span
                  aria-hidden="true"
                  className="hero-title-shadow pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] whitespace-nowrap"
                >
                  Classic Sudoku!
                </span>
                <span className="hero-title-front relative whitespace-nowrap">
                  Classic Sudoku!
                </span>
              </span>
              <SudokuHeadingIcon className="hidden h-9 w-16 shrink-0 sm:block" />
            </h1>

            <SparkleAccentsRight className="animate-float-delayed pointer-events-none -ml-1 h-12 w-9 shrink-0 sm:h-16 sm:w-12" />
          </div>

          <p className="mt-2.5 max-w-2xl text-[0.94rem] font-semibold leading-snug text-[#3D385B] sm:text-[1.03rem]">
            Sharpen your logic with classic 9x9 Sudoku puzzles. Choose your level and start solving!
          </p>
        </section>

        {/* Active Board OR Difficulty Selection */}
        {activeMode ? (
          <section className="mt-7 sm:mt-8">
            <SudokuBoard
              key={activeMode}
              mode={activeMode}
              onBack={backToLevels}
              onStatsUpdate={setStats}
            />
          </section>
        ) : (
          <>
            {/* Difficulty Cards */}
            <section aria-label="Sudoku difficulties" className="mt-7 sm:mt-8">
              <h2 className="font-display text-[1.1rem] font-bold text-[#1E1B3A] sm:text-[1.2rem]">
                Choose Your Difficulty
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6">
                {SUDOKU_LEVELS.map((level) => (
                  <article
                    key={level.id}
                    className={`relative flex flex-col rounded-2xl border-[1.8px] p-4 transition-all duration-200 hover:-translate-y-1 sm:p-5 ${level.bgClass} ${level.borderClass} ${level.shadowClass}`}
                  >
                    {/* Top pill badge */}
                    <div className="mb-3 flex justify-start lg:justify-center">
                      <span
                        className={`rounded-full border px-3 py-0.5 text-[0.72rem] font-extrabold ${level.badgeClass}`}
                      >
                        {level.badge}
                      </span>
                    </div>

                    {/* Responsive card body: horizontal on mobile/tablet, vertical on desktop */}
                    <div className="flex flex-row items-center gap-4 lg:flex-col lg:items-stretch lg:gap-0">
                      <div className="shrink-0 lg:mb-4">
                        <SudokuCardPreview
                          grid={level.sampleGrid}
                          accentHex={level.accentHex}
                        />
                      </div>

                      <div className="flex flex-1 flex-col lg:text-left">
                        <div className="lg:text-center">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold ${level.cluesPillClass}`}
                          >
                            {level.cluesLabel}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-[1.22rem] font-bold text-[#1E1B3A] sm:text-[1.35rem]">
                          {level.title}
                        </h3>
                        <p className="mt-1 text-[0.82rem] font-semibold leading-snug text-[#464066] sm:text-[0.86rem]">
                          {level.description}
                        </p>

                        <button
                          type="button"
                          onClick={() => launchMode(level.id)}
                          className={`mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold shadow-xs transition-all active:scale-[0.98] ${level.btnClass}`}
                        >
                          <span>{level.buttonLabel}</span>
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Quick Modes Row */}
            <section aria-label="Quick Sudoku modes" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
              {/* Daily Sudoku */}
              <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#D5C9F2] bg-[#F5F1FF] p-4 shadow-2xs sm:p-5">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-[1.08rem] font-bold text-[#1E1B3A]">
                    <Calendar className="h-4.5 w-4.5 text-[#8A61DF]" aria-hidden="true" />
                    Daily Sudoku
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#524C72]">
                    Solve today&apos;s puzzle and earn daily badges!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => launchMode('daily')}
                  className="mt-4 w-full cursor-pointer rounded-xl border border-[#CFC0EE] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#EAE1FD]"
                >
                  Play Today
                </button>
              </div>

              {/* Time Attack */}
              <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#BBD9F5] bg-[#EFF7FF] p-4 shadow-2xs sm:p-5">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-[1.08rem] font-bold text-[#1E1B3A]">
                    <Timer className="h-4.5 w-4.5 text-[#468CE6]" aria-hidden="true" />
                    Time Attack
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#485772]">
                    Race against the clock to solve a quick Sudoku!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => launchMode('time-attack')}
                  className="mt-4 w-full cursor-pointer rounded-xl border border-[#B4D5F9] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#DCECFD]"
                >
                  Start Timer
                </button>
              </div>

              {/* Sudoku Trophy Cup */}
              <div className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#F0DC9A] bg-[#FFFBEB] p-4 shadow-2xs sm:p-5">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-[1.08rem] font-bold text-[#1E1B3A]">
                    <Trophy className="h-4.5 w-4.5 text-[#E5AD22]" aria-hidden="true" />
                    Sudoku Trophy Cup
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-relaxed text-[#6E5C32]">
                    Track your solved boards &amp; climb your personal bests!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setTrophyOpen(true)}
                  className="mt-4 w-full cursor-pointer rounded-xl border border-[#EBD58C] bg-white px-4 py-2 text-xs font-extrabold text-[#1E1B3A] shadow-2xs transition-colors hover:bg-[#FDF0BD]"
                >
                  View Ranking
                </button>
              </div>
            </section>
          </>
        )}

        {/* Feature Checklist Footer */}
        <footer className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[#F0EDF7] pt-5 text-xs font-bold text-[#5C567A]">
          {[
            'Auto-Check Mistakes',
            'Notes & Pencil',
            'Unlimited Undo',
            'Smart Hints',
          ].map((feat) => (
            <span key={feat} className="inline-flex items-center gap-1">
              <Check className="h-3.5 w-3.5 text-[#3FBCAE]" strokeWidth={3} aria-hidden="true" />
              {feat}
            </span>
          ))}
        </footer>
      </div>

      {/* Trophy Cup Modal */}
      {trophyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B3A]/50 p-4 backdrop-blur-[3px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trophy-modal-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeTrophy();
          }}
        >
          <div className="w-full max-w-[460px] overflow-hidden rounded-3xl border-2 border-[#F0DC9A] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F5E9C4] bg-[#FFFBEB] px-5 py-4">
              <h2 id="trophy-modal-title" className="flex items-center gap-2 font-display text-xl font-bold text-[#1E1B3A]">
                <Trophy className="h-5 w-5 text-[#E5AD22]" />
                Sudoku Trophy Cup
              </h2>
              <button
                type="button"
                onClick={closeTrophy}
                aria-label="Close Trophy Cup"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#EADDA8] bg-white text-[#4E4870] hover:bg-[#FFF0EC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5">
              <div className="rounded-2xl bg-[#FFF8DF] px-4 py-3 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8A5C04]">
                  Total Boards Solved
                </p>
                <p className="font-display text-3xl font-bold text-[#1E1B3A]">{totalSolved}</p>
              </div>

              <div className="mt-4 space-y-2.5">
                {[
                  { key: 'easy', label: 'Easy Sudoku', bg: 'bg-[#EBFBF9]' },
                  { key: 'medium', label: 'Medium Sudoku', bg: 'bg-[#FFF9E4]' },
                  { key: 'hard', label: 'Hard Sudoku', bg: 'bg-[#FFF1EC]' },
                  { key: 'daily', label: 'Daily Sudoku', bg: 'bg-[#F5F1FF]' },
                ].map((row) => (
                  <div
                    key={row.key}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 ${row.bg}`}
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#1E1B3A]">{row.label}</p>
                      <p className="text-xs font-semibold text-[#5C567A]">
                        Solved: {stats[row.key]?.solved || 0}
                      </p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#1E1B3A] shadow-2xs">
                      Best:{' '}
                      {stats[row.key]?.bestTime !== null && stats[row.key]?.bestTime !== undefined
                        ? formatTime(stats[row.key].bestTime)
                        : '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
