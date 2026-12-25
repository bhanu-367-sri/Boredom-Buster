import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Play, Gamepad2, Trophy, Sparkles, Zap } from 'lucide-react';
import GameCover from '../components/GameCover';
import GameModal from '../components/GameModal';
import {
  SparkleAccentsLeft,
  SparkleAccentsRight,
  ArcadeControllerIcon,
} from '../components/Illustrations';
import { GAME_TABS, GAMES, getGameById } from '../data/games';
import { loadHighScores } from '../utils/scores';
import SnakeGame from '../components/games/SnakeGame';
import PaintGame from '../components/games/PaintGame';
import DotsGame from '../components/games/DotsGame';
import BrickBusterGame from '../components/games/BrickBusterGame';
import MemoryMatchGame from '../components/games/MemoryMatchGame';
import TicTacToeGame from '../components/games/TicTacToeGame';

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('all');
  const [activeGameId, setActiveGameId] = useState(() => searchParams.get('play') || null);
  const [scores, setScores] = useState(() => loadHighScores());

  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();
  const activeGame = activeGameId ? getGameById(activeGameId) : null;

  const visibleGames = useMemo(() => {
    return GAMES.filter((game) => {
      if (searchQuery) {
        return (
          game.title.toLowerCase().includes(searchQuery) ||
          game.tag.toLowerCase().includes(searchQuery) ||
          game.description.toLowerCase().includes(searchQuery)
        );
      }
      if (activeTab === 'all' || activeTab === 'scores') return true;
      return game.categories.includes(activeTab);
    });
  }, [activeTab, searchQuery]);

  function openGame(gameId) {
    setActiveGameId(gameId);
  }

  function closeGame() {
    setActiveGameId(null);
    if (searchParams.has('play')) {
      const next = new URLSearchParams(searchParams);
      next.delete('play');
      setSearchParams(next, { replace: true });
    }
  }

  function clearSearch() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function formatScore(game) {
    if (game.id === 'paint') return 'Sandbox';
    const val = scores[game.id];
    if (val === null || val === undefined || (game.id !== 'memory-match' && val === 0)) {
      return '—';
    }
    return `${val} ${game.scoreUnit}`;
  }

  function renderActiveGame() {
    switch (activeGameId) {
      case 'snake':
        return <SnakeGame onScoreUpdate={setScores} />;
      case 'paint':
        return <PaintGame />;
      case 'combine-dots':
        return <DotsGame onScoreUpdate={setScores} />;
      case 'brick-buster':
        return <BrickBusterGame onScoreUpdate={setScores} />;
      case 'memory-match':
        return <MemoryMatchGame onScoreUpdate={setScores} />;
      case 'tic-tac-toe':
        return <TicTacToeGame onScoreUpdate={setScores} />;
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
            Mini Games
          </span>
        </nav>

        {/* Hero Heading */}
        <section className="mt-4 flex flex-col items-center text-center sm:mt-5">
          <div className="relative inline-flex items-center justify-center">
            <SparkleAccentsLeft className="animate-float-slow pointer-events-none -mr-1 h-12 w-10 shrink-0 sm:h-16 sm:w-12" />

            <h1 className="relative inline-flex items-center gap-2 font-display text-[1.78rem] font-bold leading-none sm:text-[2.65rem] lg:text-[2.9rem]">
              <span className="relative">
                <span
                  aria-hidden="true"
                  className="hero-title-shadow pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] whitespace-nowrap"
                >
                  Mini Game Arcade!
                </span>
                <span className="hero-title-front relative whitespace-nowrap">
                  Mini Game Arcade!
                </span>
              </span>
              <ArcadeControllerIcon className="h-7 w-9 shrink-0 sm:h-10 sm:w-12" />
            </h1>

            <SparkleAccentsRight className="animate-float-delayed pointer-events-none -ml-1 h-12 w-10 shrink-0 sm:h-16 sm:w-12" />
          </div>

          <p className="mt-2.5 max-w-2xl text-[0.94rem] font-semibold leading-snug text-[#3D385B] sm:text-[1.03rem]">
            Quick, fun games to play instantly when you are bored. No downloads, just click &amp; play!
          </p>
        </section>

        {/* 6 Pastel Category Filter Tabs */}
        <section aria-label="Game categories" className="mt-7 sm:mt-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
            {GAME_TABS.map((tab) => {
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
                  className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border-[1.8px] px-2.5 py-2.5 text-center text-[0.8rem] font-extrabold text-[#1E1B3A] transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B3A]/25 sm:px-3 sm:py-3 sm:text-[0.86rem] ${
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
                  <span aria-hidden="true" className="shrink-0 text-[0.88rem] sm:text-[0.95rem]">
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
              <span className="text-[#7A7499]">({visibleGames.length})</span>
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

        {/* High Scores View OR Game Cards Grid */}
        {activeTab === 'scores' && !searchQuery ? (
          <section className="mt-7 overflow-hidden rounded-3xl border-[1.5px] border-[#C9CEF6] bg-[#F6F7FF] p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-[#6C77E6]" />
                <h2 className="font-display text-2xl font-bold text-[#1E1B3A]">
                  Your Local High Scores
                </h2>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#5A5E7A] shadow-2xs">
                Saved in this browser
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GAMES.map((game) => (
                <div
                  key={game.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E5F9] bg-white p-4 shadow-2xs"
                >
                  <div>
                    <p className="font-display text-base font-bold text-[#1E1B3A]">{game.title}</p>
                    <p className="text-xs font-semibold text-[#6E6890]">{game.scoreLabel}</p>
                    <p className="mt-1 font-display text-lg font-bold text-[#353FA3]">
                      {formatScore(game)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openGame(game.id)}
                    className="surprise-btn shrink-0 cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold text-[#1E1B3A]"
                  >
                    Play
                  </button>
                </div>
              ))}
            </div>
          </section>
        ) : visibleGames.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visibleGames.map((game) => (
              <article
                key={game.id}
                className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#E7E3F1] bg-white shadow-[0_6px_18px_-8px_rgba(30,27,58,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D0C8E8] hover:shadow-[0_14px_28px_-10px_rgba(30,27,58,0.16)]"
              >
                {/* Illustrated SVG Cover */}
                <button
                  type="button"
                  onClick={() => openGame(game.id)}
                  aria-label={`Play ${game.title}`}
                  className="relative aspect-[16/7.3] w-full cursor-pointer overflow-hidden border-b border-[#F0EDF7] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4D93EC]"
                >
                  <GameCover
                    gameId={game.id}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-[1.1rem] font-bold leading-snug text-[#1E1B3A]">
                      {game.title}
                    </h2>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold ${game.badgeClass}`}
                    >
                      {game.tag}
                    </span>
                  </div>

                  {/* Full-width Play Now Button */}
                  <div className="mt-auto pt-3.5">
                    <button
                      type="button"
                      onClick={() => openGame(game.id)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#DFDBE9] bg-[#FBFBFD] px-4 py-2 text-[0.88rem] font-bold text-[#1E1B3A] transition-all duration-150 hover:border-[#C2B7E3] hover:bg-[#F3EEFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B6BE8]/40"
                    >
                      <Play className="h-4 w-4 text-[#433E63]" aria-hidden="true" />
                      <span>Play Now</span>
                      <Gamepad2 className="h-4 w-4 text-[#433E63]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border-[1.5px] border-dashed border-[#D8D1EA] bg-[#FAF8FF] px-6 py-12 text-center">
            <p className="font-display text-xl font-bold text-[#1E1B3A]">No games matched that search</p>
            <p className="mt-1.5 text-sm font-medium text-[#5E587D]">
              Try searching for Snake, Paint, Dots, Brick, Memory, or Tic-Tac-Toe.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="surprise-btn mt-5 cursor-pointer rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              Show All Games
            </button>
          </div>
        )}

        {/* Trending Bar Footer */}
        <footer className="mt-10 flex flex-wrap items-center justify-center gap-1.5 border-t border-[#F0EDF7] pt-5 text-center text-xs font-semibold text-[#6E6890] sm:text-sm">
          <Zap className="h-4 w-4 fill-[#FFD35C] text-[#E6AF24]" aria-hidden="true" />
          <span>
            Trending Game: <strong className="text-[#1E1B3A]">Snake Game</strong>
            {scores.snake > 0 ? ` (Your Best: ${scores.snake} pts)` : ' · Beat your high score!'}
          </span>
        </footer>
      </div>

      {/* Playable Game Modal */}
      <GameModal game={activeGame} onClose={closeGame}>
        {renderActiveGame()}
      </GameModal>
    </main>
  );
}
