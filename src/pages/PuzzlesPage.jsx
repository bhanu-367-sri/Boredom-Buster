import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Play, Sparkles, Zap } from 'lucide-react';
import PuzzleCover from '../components/PuzzleCover';
import GameModal from '../components/GameModal';
import {
  SparkleAccentsLeft,
  SparkleAccentsRight,
  PuzzleBulbIcon,
} from '../components/Illustrations';
import { PUZZLE_TABS, PUZZLES, getPuzzleById } from '../data/puzzles';
import DailyRiddlesPuzzle from '../components/puzzles/DailyRiddlesPuzzle';
import WordSearchPuzzle from '../components/puzzles/WordSearchPuzzle';
import JigsawPuzzle from '../components/puzzles/JigsawPuzzle';
import LogicGridPuzzle from '../components/puzzles/LogicGridPuzzle';
import MazePuzzle from '../components/puzzles/MazePuzzle';
import MatchstickPuzzle from '../components/puzzles/MatchstickPuzzle';

export default function PuzzlesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('all');
  const [activePuzzleId, setActivePuzzleId] = useState(() => searchParams.get('solve') || null);
  const [earnedPoints, setEarnedPoints] = useState(0);

  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();
  const activePuzzle = activePuzzleId ? getPuzzleById(activePuzzleId) : null;

  const visiblePuzzles = useMemo(() => {
    return PUZZLES.filter((puzzle) => {
      if (searchQuery) {
        return (
          puzzle.title.toLowerCase().includes(searchQuery) ||
          puzzle.tag.toLowerCase().includes(searchQuery) ||
          puzzle.description.toLowerCase().includes(searchQuery)
        );
      }
      if (activeTab === 'all') return true;
      return puzzle.categories.includes(activeTab);
    });
  }, [activeTab, searchQuery]);

  function openPuzzle(puzzleId) {
    setActivePuzzleId(puzzleId);
  }

  function closePuzzle() {
    setActivePuzzleId(null);
    if (searchParams.has('solve')) {
      const next = new URLSearchParams(searchParams);
      next.delete('solve');
      setSearchParams(next, { replace: true });
    }
  }

  function clearSearch() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function renderSolver() {
    switch (activePuzzleId) {
      case 'daily-riddles':
        return <DailyRiddlesPuzzle onPointsEarned={(pts) => setEarnedPoints((p) => p + pts)} />;
      case 'jigsaw-puzzles':
        return <JigsawPuzzle />;
      case 'word-search':
        return <WordSearchPuzzle />;
      case 'logic-grid':
        return <LogicGridPuzzle />;
      case 'maze-escape':
        return <MazePuzzle />;
      case 'matchstick-teasers':
        return <MatchstickPuzzle />;
      default:
        return null;
    }
  }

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
            Puzzles
          </span>
        </nav>

        {/* Hero Heading */}
        <section className="mt-4 flex flex-col items-center text-center sm:mt-5">
          <div className="relative inline-flex items-center justify-center">
            <SparkleAccentsLeft className="animate-float-slow pointer-events-none -mr-1 h-12 w-9 shrink-0 sm:h-16 sm:w-12" />

            <h1 className="relative inline-flex items-center gap-1.5 font-display text-[1.6rem] font-bold leading-none sm:gap-2.5 sm:text-[2.6rem] lg:text-[2.9rem]">
              <span className="relative">
                <span
                  aria-hidden="true"
                  className="hero-title-shadow pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] whitespace-nowrap"
                >
                  Brain Puzzles &amp; Riddles!
                </span>
                <span className="hero-title-front relative whitespace-nowrap">
                  Brain Puzzles &amp; Riddles!
                </span>
              </span>
              <PuzzleBulbIcon className="hidden h-9 w-14 shrink-0 sm:block sm:h-10 sm:w-16" />
            </h1>

            <SparkleAccentsRight className="animate-float-delayed pointer-events-none -ml-1 h-12 w-9 shrink-0 sm:h-16 sm:w-12" />
          </div>

          <p className="mt-2.5 max-w-2xl text-[0.94rem] font-semibold leading-snug text-[#3D385B] sm:text-[1.03rem]">
            Tease your brain with daily riddles, jigsaw puzzles, word hunts, and logic challenges!
          </p>
        </section>

        {/* 6 Pastel Category Filter Tabs */}
        <section aria-label="Puzzle categories" className="mt-7 sm:mt-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
            {PUZZLE_TABS.map((tab) => {
              const isActive = !searchQuery && activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (searchQuery) clearSearch();
                  }}
                  aria-pressed={isActive}
                  className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[1.8px] px-2.5 py-2.5 text-center text-[0.79rem] font-extrabold text-[#1E1B3A] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B3A]/25 sm:px-3 sm:py-3 sm:text-[0.84rem] ${
                    tab.bg
                  } ${
                    isActive
                      ? `${tab.activeBorder} ${tab.activeShadow} -translate-y-0.5`
                      : `${tab.border} hover:-translate-y-0.5 hover:shadow-sm`
                  }`}
                >
                  {isActive && (
                    <span
                      className={`absolute -top-2.5 right-2 rounded-full border px-2 py-0.5 text-[0.6rem] font-extrabold leading-none tracking-wide ${tab.activeBadge}`}
                    >
                      Active
                    </span>
                  )}
                  <span className="whitespace-nowrap">{tab.label}</span>
                  <span aria-hidden="true" className="shrink-0 text-[0.86rem]">
                    {tab.emoji}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Search Indicator */}
        {searchQuery && (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-[#9B6BE8]" />
            <h2 className="font-display text-lg font-bold text-[#1E1B3A]">
              Search results for &ldquo;{searchParams.get('q')}&rdquo;{' '}
              <span className="text-[#7A7499]">({visiblePuzzles.length})</span>
            </h2>
            <button
              type="button"
              onClick={clearSearch}
              className="ml-1 cursor-pointer rounded-full border border-[#DCD6EC] bg-[#F8F6FC] px-3 py-0.5 text-xs font-bold text-[#5A349E] hover:bg-[#EFE9FB]"
            >
              Clear
            </button>
          </div>
        )}

        {/* Puzzle Cards Grid */}
        {visiblePuzzles.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visiblePuzzles.map((puzzle) => (
              <article
                key={puzzle.id}
                className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#E7E3F1] bg-white shadow-[0_6px_18px_-8px_rgba(30,27,58,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D0C8E8] hover:shadow-[0_14px_28px_-10px_rgba(30,27,58,0.16)]"
              >
                <button
                  type="button"
                  onClick={() => openPuzzle(puzzle.id)}
                  aria-label={`${puzzle.actionLabel}: ${puzzle.title}`}
                  className="relative aspect-[16/7.3] w-full cursor-pointer overflow-hidden border-b border-[#F0EDF7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9B6BE8]"
                >
                  <PuzzleCover
                    puzzleId={puzzle.id}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-[1.08rem] font-bold leading-snug text-[#1E1B3A]">
                      {puzzle.title}
                    </h2>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold ${puzzle.badgeClass}`}
                    >
                      {puzzle.tag}
                    </span>
                  </div>

                  <div className="mt-auto pt-3.5">
                    <button
                      type="button"
                      onClick={() => openPuzzle(puzzle.id)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#DFDBE9] bg-[#FBFBFD] px-4 py-2 text-[0.88rem] font-bold text-[#1E1B3A] transition-all duration-150 hover:border-[#C2B7E3] hover:bg-[#F3EEFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B6BE8]/40"
                    >
                      <Play className="h-4 w-4 text-[#433E63]" aria-hidden="true" />
                      <span>{puzzle.actionLabel}</span>
                      <span aria-hidden="true">{puzzle.actionEmoji}</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border-[1.5px] border-dashed border-[#D8D1EA] bg-[#FAF8FF] px-6 py-12 text-center">
            <p className="font-display text-xl font-bold text-[#1E1B3A]">No puzzles matched that search</p>
            <p className="mt-1.5 text-sm font-medium text-[#5E587D]">
              Try searching for Riddles, Jigsaw, Word Search, Logic, Maze, or Matchstick.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="surprise-btn mt-5 cursor-pointer rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              Show All Puzzles
            </button>
          </div>
        )}

        {/* Daily Challenge Footer */}
        <footer className="mt-10 flex flex-wrap items-center justify-center gap-1.5 border-t border-[#F0EDF7] pt-5 text-center text-xs font-semibold text-[#6E6890] sm:text-sm">
          <Zap className="h-4 w-4 fill-[#FFD35C] text-[#E6AF24]" aria-hidden="true" />
          <span>
            Daily Challenge: <strong className="text-[#1E1B3A]">Solve the Riddle of the Day</strong>
            {earnedPoints > 0
              ? ` · Session Points: ${earnedPoints} pts`
              : ' & earn bonus brain points!'}
          </span>
        </footer>
      </div>

      {/* Interactive Solver Modal */}
      <GameModal game={activePuzzle} onClose={closePuzzle}>
        {renderSolver()}
      </GameModal>
    </main>
  );
}
