import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import StoryCover from '../components/StoryCover';
import { SparkleAccentsLeft, SparkleAccentsRight, StackedBooksIcon } from '../components/Illustrations';
import { STORY_GENRES, STORIES, getGenreById } from '../data/stories';

export default function StoriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGenre = searchParams.get('genre');
  const validInitial = STORY_GENRES.some((g) => g.id === initialGenre)
    ? initialGenre
    : 'adventure';

  const [activeGenreId, setActiveGenreId] = useState(validInitial);
  const [sortBy, setSortBy] = useState('popular');

  const activeGenre = getGenreById(activeGenreId);
  const searchQuery = (searchParams.get('q') || '').trim().toLowerCase();

  const genreCounts = useMemo(() => {
    const counts = {};
    for (const g of STORY_GENRES) {
      counts[g.id] = STORIES.filter((s) => s.genre === g.id).length;
    }
    return counts;
  }, []);

  const visibleStories = useMemo(() => {
    const list = STORIES.filter((story) => {
      if (searchQuery) {
        return (
          story.title.toLowerCase().includes(searchQuery) ||
          story.summary.toLowerCase().includes(searchQuery) ||
          story.genre.toLowerCase().includes(searchQuery)
        );
      }
      return story.genre === activeGenreId;
    });

    const sorted = [...list];
    if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    } else if (sortBy === 'az') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [activeGenreId, searchQuery, sortBy]);

  function handleSelectGenre(genreId) {
    setActiveGenreId(genreId);
    const next = new URLSearchParams(searchParams);
    next.set('genre', genreId);
    next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function handleClearSearch() {
    const next = new URLSearchParams(searchParams);
    next.delete('q');
    setSearchParams(next, { replace: true });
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
            Stories
          </span>
        </nav>

        {/* Centered Hero Header */}
        <section className="mt-4 flex flex-col items-center text-center sm:mt-5">
          <div className="relative inline-flex items-center justify-center">
            <SparkleAccentsLeft className="animate-float-slow pointer-events-none -mr-1 h-12 w-10 shrink-0 sm:h-16 sm:w-12" />

            <h1 className="relative inline-flex items-center gap-2 font-display text-[1.95rem] font-bold leading-none sm:text-[2.7rem] lg:text-[2.9rem]">
              <span className="relative">
                <span
                  aria-hidden="true"
                  className="hero-title-shadow pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[3px] whitespace-nowrap"
                >
                  Dive Into Stories!
                </span>
                <span className="hero-title-front relative whitespace-nowrap">
                  Dive Into Stories!
                </span>
              </span>
              <StackedBooksIcon className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
            </h1>

            <SparkleAccentsRight className="animate-float-delayed pointer-events-none -ml-1 h-12 w-10 shrink-0 sm:h-16 sm:w-12" />
          </div>

          <p className="mt-2.5 max-w-xl text-[0.94rem] font-semibold leading-snug text-[#3D385B] sm:text-[1.03rem]">
            Choose a genre to find your perfect read. Click any story to open and read!
          </p>
        </section>

        {/* Genre Filter Bar */}
        <section aria-label="Story genres" className="mt-8 sm:mt-9">
          <h2 className="font-display text-[1.02rem] font-bold text-[#1E1B3A] sm:text-[1.08rem]">
            Divide by Genres
          </h2>

          <div className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-6">
            {STORY_GENRES.map((genre) => {
              const isActive = !searchQuery && genre.id === activeGenreId;
              const count = genreCounts[genre.id] || 0;
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => handleSelectGenre(genre.id)}
                  aria-pressed={isActive}
                  className={`relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-[1.8px] px-2 py-3 text-center transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1B3A]/25 sm:px-3 sm:py-3.5 ${
                    genre.cardBg
                  } ${
                    isActive
                      ? `${genre.cardActiveBorder} ${genre.cardActiveShadow} -translate-y-0.5`
                      : `${genre.cardBorder} hover:-translate-y-0.5 hover:shadow-md`
                  }`}
                >
                  {isActive && (
                    <span
                      className={`absolute -top-2.5 right-2 rounded-full border px-2 py-0.5 text-[0.62rem] font-extrabold leading-none tracking-wide shadow-xs ${genre.activeBadge}`}
                    >
                      Active
                    </span>
                  )}

                  <span className="flex items-center gap-1 text-[0.86rem] font-extrabold text-[#1E1B3A] sm:text-[0.95rem]">
                    <span>{genre.label}</span>
                    <span aria-hidden="true" className="text-[0.88rem] sm:text-[0.96rem]">
                      {genre.emoji}
                    </span>
                  </span>

                  <span
                    className={`mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.68rem] font-bold sm:text-[0.73rem] ${genre.countPill}`}
                  >
                    {count} {count === 1 ? 'Story' : 'Stories'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Section Header + Sort Dropdown */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 sm:mt-9">
          <div className="flex items-center gap-2">
            {searchQuery ? (
              <>
                <Sparkles className="h-5 w-5 text-[#9B6BE8]" aria-hidden="true" />
                <h2 className="font-display text-[1.2rem] font-bold text-[#1E1B3A] sm:text-[1.35rem]">
                  Search results for &ldquo;{searchParams.get('q')}&rdquo;{' '}
                  <span className="font-semibold text-[#7A7499]">({visibleStories.length})</span>
                </h2>
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="ml-2 cursor-pointer rounded-full border border-[#DCD6EC] bg-[#F8F6FC] px-3 py-0.5 text-xs font-bold text-[#5A349E] hover:bg-[#EFE9FB]"
                >
                  Clear
                </button>
              </>
            ) : (
              <>
                <span aria-hidden="true" className="text-xl sm:text-2xl">
                  {activeGenre.emoji}
                </span>
                <h2 className="font-display text-[1.22rem] font-bold text-[#1E1B3A] sm:text-[1.38rem]">
                  {activeGenre.label} Stories{' '}
                  <span className="font-semibold text-[#7A7499]">({visibleStories.length})</span>
                </h2>
              </>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold text-[#575175]">
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort stories"
              className="cursor-pointer rounded-lg border border-[#DCD8EA] bg-white px-3 py-1.5 text-sm font-bold text-[#1E1B3A] shadow-2xs transition-colors hover:border-[#B9AED9] focus:border-[#9B6BE8] focus:outline-none focus:ring-2 focus:ring-[#E6DCFC]"
            >
              <option value="popular">Popular</option>
              <option value="newest">Newest</option>
              <option value="az">A–Z</option>
            </select>
          </label>
        </div>

        {/* Story Cards Grid: 3 columns desktop, 2 tablet, 1 mobile */}
        {visibleStories.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {visibleStories.map((story) => {
              const genre = getGenreById(story.genre);
              return (
                <article
                  key={story.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#E7E3F1] bg-white shadow-[0_6px_18px_-8px_rgba(30,27,58,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D3CAE8] hover:shadow-[0_14px_28px_-10px_rgba(30,27,58,0.16)]"
                >
                  <Link
                    to={`/stories/${story.id}`}
                    className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#33BCB0]"
                  >
                    {/* Illustrated Cover */}
                    <div
                      className="relative aspect-[16/7.2] w-full overflow-hidden border-b border-[#F0EDF7]"
                      style={{ backgroundColor: genre.coverTint }}
                    >
                      <StoryCover
                        coverId={story.coverId}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col p-4 sm:p-4.5">
                      <div className="flex items-start justify-between gap-2.5">
                        <h3 className="font-display text-[1.08rem] font-bold leading-snug text-[#1E1B3A] sm:text-[1.12rem]">
                          {story.title}
                        </h3>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[0.7rem] font-bold ${genre.genreBadge}`}
                        >
                          {genre.label}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[0.83rem] font-medium leading-relaxed text-[#5F597D]">
                        {story.summary}
                      </p>

                      {/* Read Now Button */}
                      <div className="mt-auto pt-4">
                        <span className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DFDBE9] bg-[#FBFBFD] px-4 py-2 text-[0.86rem] font-bold text-[#1E1B3A] transition-all duration-150 group-hover:border-[#C5BDDD] group-hover:bg-[#F3EEFF]">
                          <BookOpen className="h-4 w-4 text-[#433E63]" aria-hidden="true" />
                          <span>Read Now</span>
                          <ArrowRight
                            className="h-4 w-4 text-[#433E63] transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border-[1.5px] border-dashed border-[#D8D1EA] bg-[#FAF8FF] px-6 py-12 text-center">
            <p className="font-display text-xl font-bold text-[#1E1B3A]">No stories matched that search</p>
            <p className="mt-1.5 text-sm font-medium text-[#5E587D]">
              Try a different keyword or hop back into one of the six pastel genres above.
            </p>
            <button
              type="button"
              onClick={handleClearSearch}
              className="surprise-btn mt-5 cursor-pointer rounded-xl px-5 py-2 text-sm font-bold text-[#1E1B3A]"
            >
              Show {activeGenre.label} Stories
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
