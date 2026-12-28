import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Sparkles } from 'lucide-react';
import { LightningLogo, ProfileAvatar } from './Illustrations';
import { CATEGORIES, NAV_LINKS } from '../data/categories';
import { STORIES, getGenreById } from '../data/stories';
import { GAMES } from '../data/games';
import { PUZZLES } from '../data/puzzles';
import { getRandomSurpriseRoute } from '../utils/surprise';

const SUDOKU_SEARCH_ITEMS = [
  { id: 'easy', title: 'Easy Sudoku', tag: '32–38 clues', path: '/sudoku?level=easy', badgeClass: 'bg-[#D3F3EE] text-[#156C63]' },
  { id: 'medium', title: 'Medium Sudoku', tag: '26–31 clues', path: '/sudoku?level=medium', badgeClass: 'bg-[#FDF0BD] text-[#8A5D05]' },
  { id: 'hard', title: 'Hard Sudoku', tag: '18–24 clues', path: '/sudoku?level=hard', badgeClass: 'bg-[#FCE1D6] text-[#A93E23]' },
  { id: 'daily', title: 'Daily Sudoku', tag: 'Daily', path: '/sudoku?level=daily', badgeClass: 'bg-[#EAE1FD] text-[#5A349E]' },
  { id: 'time-attack', title: 'Time Attack', tag: '5:00 Timer', path: '/sudoku?level=time-attack', badgeClass: 'bg-[#DCECFD] text-[#1F5CA3]' },
  { id: 'trophy', title: 'Sudoku Trophy Cup', tag: 'Ranking', path: '/sudoku?view=trophy', badgeClass: 'bg-[#FDF0BD] text-[#8A5D05]' },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isStoriesSection = location.pathname.startsWith('/stories');
  const isGamesSection = location.pathname.startsWith('/games');
  const isPuzzlesSection = location.pathname.startsWith('/puzzles');
  const isSudokuSection = location.pathname.startsWith('/sudoku');
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState(false);
  const searchBoxRef = useRef(null);

  const q = query.trim().toLowerCase();

  const filteredCategories = q
    ? CATEGORIES.filter((item) => {
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.some((k) => k.includes(q))
        );
      })
    : [];

  const filteredStories = q
    ? STORIES.filter(
        (story) =>
          story.title.toLowerCase().includes(q) ||
          story.genre.toLowerCase().includes(q) ||
          story.summary.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const filteredGames = q
    ? GAMES.filter(
        (game) =>
          game.title.toLowerCase().includes(q) ||
          game.tag.toLowerCase().includes(q) ||
          game.description.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const filteredPuzzles = q
    ? PUZZLES.filter(
        (puzzle) =>
          puzzle.title.toLowerCase().includes(q) ||
          puzzle.tag.toLowerCase().includes(q) ||
          puzzle.description.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const filteredSudoku = q
    ? SUDOKU_SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.tag.toLowerCase().includes(q) ||
          'sudoku'.includes(q)
      ).slice(0, 4)
    : [];

  useEffect(() => {
    function handleOutsideClick(e) {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!authNotice) return;
    const t = setTimeout(() => setAuthNotice(false), 2600);
    return () => clearTimeout(t);
  }, [authNotice]);

  function handleSurpriseMe() {
    setMobileMenuOpen(false);
    navigate(getRandomSurpriseRoute());
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (isPuzzlesSection && q) {
      navigate(`/puzzles?q=${encodeURIComponent(query.trim())}`);
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (isGamesSection && q) {
      navigate(`/games?q=${encodeURIComponent(query.trim())}`);
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (isStoriesSection && q) {
      navigate(`/stories?q=${encodeURIComponent(query.trim())}`);
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (filteredSudoku.length > 0 && q.includes('sudoku')) {
      navigate(filteredSudoku[0].path);
      setQuery('');
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (filteredPuzzles.length > 0) {
      navigate(`/puzzles?solve=${filteredPuzzles[0].id}`);
      setQuery('');
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (filteredGames.length > 0) {
      navigate(`/games?play=${filteredGames[0].id}`);
      setQuery('');
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (filteredStories.length > 0) {
      navigate(`/stories/${filteredStories[0].id}`);
      setQuery('');
      setSearchFocused(false);
      setMobileSearchOpen(false);
      return;
    }
    if (filteredCategories.length > 0) {
      navigate(filteredCategories[0].path);
      setQuery('');
      setSearchFocused(false);
      setMobileSearchOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Brand */}
        <Link
          to="/"
          onClick={() => {
            setMobileMenuOpen(false);
            setMobileSearchOpen(false);
          }}
          className="flex shrink-0 items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C6AE8]/60"
        >
          <LightningLogo className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="font-display text-[1.22rem] font-bold tracking-tight text-[#1E1B3A] sm:text-[1.32rem]">
            Boredom Buster
          </span>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[0.95rem] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'font-bold text-[#1E1B3A]'
                    : 'text-[#433E63] hover:text-[#1E1B3A]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pastel-rainbow-bar absolute -bottom-0.5 left-0 right-0 h-[3px] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-3.5">
          {/* Search Bar */}
          <div ref={searchBoxRef} className="relative">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8D89A8]"
                strokeWidth={2.2}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder={
                  isSudokuSection
                    ? 'Search sudoku...'
                    : isPuzzlesSection
                      ? 'Search puzzles...'
                      : isGamesSection
                        ? 'Search games...'
                        : isStoriesSection
                          ? 'Search stories...'
                          : 'Search activities...'
                }
                aria-label={
                  isSudokuSection
                    ? 'Search puzzles and sudoku'
                    : isPuzzlesSection
                      ? 'Search puzzles'
                      : isGamesSection
                        ? 'Search games'
                        : isStoriesSection
                          ? 'Search stories'
                          : 'Search Boredom Buster activities'
                }
                className="h-9.5 w-40 rounded-full border border-[#DDD8EA] bg-white pl-9 pr-3.5 text-sm font-medium text-[#1E1B3A] placeholder:text-[#8D89A8] shadow-[inset_0_1px_2px_rgba(30,27,58,0.03)] transition-all focus:w-52 focus:border-[#B6A2EB] focus:outline-none focus:ring-2 focus:ring-[#E4D9FB] xl:w-48 xl:focus:w-56"
              />
            </form>

            {searchFocused && query.trim() !== '' && (
              <div className="absolute right-0 mt-2 max-h-[70vh] w-72 overflow-y-auto rounded-2xl border border-[#E5E0F2] bg-white p-1.5 shadow-lg">
                {filteredSudoku.length > 0 && (
                  <div className="pb-1">
                    <p className="px-3 pt-1.5 pb-1 text-[0.66rem] font-extrabold uppercase tracking-wider text-[#8D89A8]">
                      Sudoku
                    </p>
                    {filteredSudoku.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => {
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F7F4FF]"
                      >
                        <span className="truncate text-sm font-bold text-[#1E1B3A]">
                          {item.title}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${item.badgeClass}`}
                        >
                          {item.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {filteredPuzzles.length > 0 && (
                  <div className={filteredSudoku.length > 0 ? 'border-t border-[#F2EFFA] pt-1 pb-1' : 'pb-1'}>
                    <p className="px-3 pt-1.5 pb-1 text-[0.66rem] font-extrabold uppercase tracking-wider text-[#8D89A8]">
                      Puzzles
                    </p>
                    {filteredPuzzles.map((puzzle) => (
                      <Link
                        key={puzzle.id}
                        to={`/puzzles?solve=${puzzle.id}`}
                        onClick={() => {
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F7F4FF]"
                      >
                        <span className="truncate text-sm font-bold text-[#1E1B3A]">
                          {puzzle.title}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${puzzle.badgeClass}`}
                        >
                          {puzzle.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {filteredGames.length > 0 && (
                  <div className={filteredPuzzles.length > 0 ? 'border-t border-[#F2EFFA] pt-1 pb-1' : 'pb-1'}>
                    <p className="px-3 pt-1.5 pb-1 text-[0.66rem] font-extrabold uppercase tracking-wider text-[#8D89A8]">
                      Mini Games
                    </p>
                    {filteredGames.map((game) => (
                      <Link
                        key={game.id}
                        to={`/games?play=${game.id}`}
                        onClick={() => {
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F7F4FF]"
                      >
                        <span className="truncate text-sm font-bold text-[#1E1B3A]">
                          {game.title}
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${game.badgeClass}`}
                        >
                          {game.tag}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}

                {filteredStories.length > 0 && (
                  <div className={filteredGames.length > 0 ? 'border-t border-[#F2EFFA] pt-1 pb-1' : 'pb-1'}>
                    <p className="px-3 pt-1.5 pb-1 text-[0.66rem] font-extrabold uppercase tracking-wider text-[#8D89A8]">
                      Stories
                    </p>
                    {filteredStories.map((story) => {
                      const genre = getGenreById(story.genre);
                      return (
                        <Link
                          key={story.id}
                          to={`/stories/${story.id}`}
                          onClick={() => {
                            setQuery('');
                            setSearchFocused(false);
                          }}
                          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F7F4FF]"
                        >
                          <span className="truncate text-sm font-bold text-[#1E1B3A]">
                            {story.title}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[0.66rem] font-bold ${genre.genreBadge}`}
                          >
                            {genre.label}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}

                {filteredCategories.length > 0 && (
                  <div className={filteredStories.length > 0 ? 'border-t border-[#F2EFFA] pt-1' : ''}>
                    <p className="px-3 pt-1 pb-1 text-[0.66rem] font-extrabold uppercase tracking-wider text-[#8D89A8]">
                      Categories
                    </p>
                    {filteredCategories.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={() => {
                          setQuery('');
                          setSearchFocused(false);
                        }}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#F7F4FF]"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#1E1B3A]">{item.title}</p>
                          <p className="text-xs text-[#645E85]">{item.subtitle}</p>
                        </div>
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.accentHex }}
                        />
                      </Link>
                    ))}
                  </div>
                )}

                {filteredSudoku.length === 0 && filteredGames.length === 0 && filteredPuzzles.length === 0 && filteredStories.length === 0 && filteredCategories.length === 0 && (
                  <p className="px-3 py-2.5 text-xs font-medium text-[#645E85]">
                    No matches for &ldquo;{query}&rdquo;. Try 2048, Mole, Simon, Sudoku, or Riddle!
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Surprise Me! Button */}
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="surprise-btn cursor-pointer whitespace-nowrap rounded-xl px-4 py-2 text-sm font-bold text-[#1E1B3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C6AE8]/60"
          >
            Surprise Me!
          </button>

          {/* Sign In */}
          <button
            type="button"
            onClick={() => setAuthNotice(true)}
            className="group flex cursor-pointer items-center gap-2 rounded-full py-1 pl-0.5 pr-2 text-sm font-semibold text-[#1E1B3A] whitespace-nowrap transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9C6AE8]/60"
          >
            <ProfileAvatar className="h-8 w-8 transition-transform duration-150 group-hover:scale-105" />
            <span>Sign In</span>
          </button>
        </div>

        {/* Right: Mobile Actions (Search, Profile, Hamburger) */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            aria-label="Toggle search"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#3D375E] transition-colors hover:bg-[#F5F2FC]"
          >
            <Search className="h-5 w-5" strokeWidth={2.1} />
          </button>

          <button
            type="button"
            onClick={() => setAuthNotice(true)}
            aria-label="Sign in or profile"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-transform active:scale-95"
          >
            <ProfileAvatar className="h-8 w-8" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setMobileSearchOpen(false);
            }}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#3D375E] transition-colors hover:bg-[#F5F2FC]"
          >
            {mobileMenuOpen ? (
              <X className="h-5.5 w-5.5" strokeWidth={2.2} />
            ) : (
              <Menu className="h-5.5 w-5.5" strokeWidth={2.2} />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Search Bar */}
      {mobileSearchOpen && (
        <div className="border-t border-[#F0ECF8] bg-white px-4 py-3 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#8D89A8]"
              strokeWidth={2.2}
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isSudokuSection
                  ? 'Search puzzles, sudoku...'
                  : isPuzzlesSection
                    ? 'Search puzzles...'
                    : isGamesSection
                      ? 'Search games...'
                      : isStoriesSection
                        ? 'Search stories...'
                        : 'Search all activities...'
              }
              className="h-10 w-full rounded-full border border-[#DDD8EA] bg-white pl-10 pr-4 text-sm font-medium text-[#1E1B3A] placeholder:text-[#8D89A8] focus:border-[#B6A2EB] focus:outline-none focus:ring-2 focus:ring-[#E4D9FB]"
            />
          </form>
          {query.trim() !== '' && (
            <div className="mt-2 max-h-64 space-y-1 overflow-y-auto">
              {filteredSudoku.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    setQuery('');
                    setMobileSearchOpen(false);
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#F7F4FF]"
                >
                  <span className="truncate text-sm font-bold text-[#1E1B3A]">{item.title}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${item.badgeClass}`}>
                    {item.tag}
                  </span>
                </Link>
              ))}
              {filteredPuzzles.map((puzzle) => (
                <Link
                  key={puzzle.id}
                  to={`/puzzles?solve=${puzzle.id}`}
                  onClick={() => {
                    setQuery('');
                    setMobileSearchOpen(false);
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#F7F4FF]"
                >
                  <span className="truncate text-sm font-bold text-[#1E1B3A]">{puzzle.title}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${puzzle.badgeClass}`}>
                    {puzzle.tag}
                  </span>
                </Link>
              ))}
              {filteredGames.map((game) => (
                <Link
                  key={game.id}
                  to={`/games?play=${game.id}`}
                  onClick={() => {
                    setQuery('');
                    setMobileSearchOpen(false);
                  }}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#F7F4FF]"
                >
                  <span className="truncate text-sm font-bold text-[#1E1B3A]">{game.title}</span>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.64rem] font-bold ${game.badgeClass}`}>
                    {game.tag}
                  </span>
                </Link>
              ))}
              {filteredStories.map((story) => {
                const genre = getGenreById(story.genre);
                return (
                  <Link
                    key={story.id}
                    to={`/stories/${story.id}`}
                    onClick={() => {
                      setQuery('');
                      setMobileSearchOpen(false);
                    }}
                    className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 hover:bg-[#F7F4FF]"
                  >
                    <span className="truncate text-sm font-bold text-[#1E1B3A]">{story.title}</span>
                    <span className={`shrink-0 rounded-full px-2 py-0.5 text-[0.66rem] font-bold ${genre.genreBadge}`}>
                      {genre.label}
                    </span>
                  </Link>
                );
              })}
              {filteredCategories.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => {
                    setQuery('');
                    setMobileSearchOpen(false);
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-[#F7F4FF]"
                >
                  <span className="text-sm font-bold text-[#1E1B3A]">{item.title}</span>
                  <span className="text-xs text-[#645E85]">{item.subtitle}</span>
                </Link>
              ))}
              {filteredStories.length === 0 && filteredCategories.length === 0 && (
                <p className="px-3 py-1.5 text-xs text-[#645E85]">No matching stories or activities yet.</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F0ECF8] bg-white px-4 pb-4 pt-2 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-[0.98rem] font-bold transition-colors ${
                    isActive
                      ? 'bg-[#F3EEFF] text-[#1E1B3A]'
                      : 'text-[#433E63] hover:bg-[#F9F7FD] hover:text-[#1E1B3A]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#F0ECF8]">
            <button
              type="button"
              onClick={handleSurpriseMe}
              className="surprise-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <Sparkles className="h-4 w-4 text-[#9C6AE8]" />
              Surprise Me!
            </button>
          </div>
        </nav>
      )}

      {/* Thin pastel rainbow bottom border */}
      <div className="pastel-rainbow-bar h-[3.5px] w-full" aria-hidden="true" />

      {/* Lightweight Sign-In placeholder toast */}
      {authNotice && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-[#DDD5F2] bg-white px-4 py-3 text-sm font-semibold text-[#1E1B3A] shadow-xl"
        >
          <ProfileAvatar className="h-7 w-7" />
          <span>Sign in is coming soon! Enjoy browsing as a guest.</span>
        </div>
      )}
    </header>
  );
}
