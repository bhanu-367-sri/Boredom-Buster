import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Play, Gamepad2, Sparkles, Zap } from 'lucide-react';
import GameCover from '../components/GameCover';
import GameModal from '../components/GameModal';
import {
  SparkleAccentsLeft,
  SparkleAccentsRight,
  ArcadeControllerIcon,
} from '../components/Illustrations';
import { GAMES, getGameById } from '../data/games';
import { loadHighScores } from '../utils/scores';
import WhackAMoleGame from '../components/games/WhackAMoleGame';
import Game2048 from '../components/games/Game2048';
import EndlessJumpGame from '../components/games/EndlessJumpGame';
import SimonSaysGame from '../components/games/SimonSaysGame';
import RpsGame from '../components/games/RpsGame';
import ReactionTestGame from '../components/games/ReactionTestGame';

export default function GamesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeGameId, setActiveGameId] = useState(() => searchParams.get('play') || null);
  const [scores, setScores] = useState(() => loadHighScores());

  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();
  const activeGame = activeGameId ? getGameById(activeGameId) : null;

  const visibleGames = useMemo(() => {
    if (!searchQuery) return GAMES;
    return GAMES.filter(
      (game) =>
        game.title.toLowerCase().includes(searchQuery) ||
        game.tag.toLowerCase().includes(searchQuery) ||
        game.description.toLowerCase().includes(searchQuery)
    );
  }, [searchQuery]);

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

  function renderActiveGame() {
    switch (activeGameId) {
      case 'whack-a-mole':
        return <WhackAMoleGame onScoreUpdate={setScores} />;
      case '2048':
        return <Game2048 onScoreUpdate={setScores} />;
      case 'endless-jump':
        return <EndlessJumpGame onScoreUpdate={setScores} />;
      case 'simon-says':
        return <SimonSaysGame onScoreUpdate={setScores} />;
      case 'rps':
        return <RpsGame onScoreUpdate={setScores} />;
      case 'reaction-test':
        return <ReactionTestGame onScoreUpdate={setScores} />;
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

        {/* Single Clean Games Grid */}
        {visibleGames.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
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
                    <h2 className="font-display text-[1.08rem] font-bold leading-snug text-[#1E1B3A]">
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
              Try searching for Whack-a-Mole, 2048, Dino Jump, Simon Says, Rock Paper Scissors, or Reaction Speed.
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
            Trending Game: <strong className="text-[#1E1B3A]">2048</strong>
            {scores['2048'] > 0 ? ` (Your Best: ${scores['2048']} pts)` : ' · Beat your high score!'}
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
