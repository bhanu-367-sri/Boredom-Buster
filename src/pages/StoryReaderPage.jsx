import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Sparkles, Type } from 'lucide-react';
import StoryCover from '../components/StoryCover';
import { getGenreById, getStoriesByGenre, getStoryById } from '../data/stories';

const FONT_SIZES = [
  { id: 'sm', label: 'A−', ariaLabel: 'Small font size', className: 'text-[0.98rem] leading-[1.8]' },
  { id: 'md', label: 'A', ariaLabel: 'Medium font size', className: 'text-[1.12rem] leading-[1.88]' },
  { id: 'lg', label: 'A+', ariaLabel: 'Large font size', className: 'text-[1.28rem] leading-[1.92]' },
];

export default function StoryReaderPage() {
  const { storyId } = useParams();
  const [fontSize, setFontSize] = useState('md');
  const story = getStoryById(storyId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [storyId]);

  if (!story) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[680px] flex-col items-center justify-center px-4 py-16 text-center">
        <div className="w-full rounded-2xl border-[1.5px] border-[#E7E3F1] bg-[#FAF8FF] p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-[#1E1B3A]">Story not found</h1>
          <p className="mt-2 text-sm font-medium text-[#5A5478]">
            We couldn&apos;t find that tale on the bookshelf. Pick another fun read from Stories!
          </p>
          <Link
            to="/stories"
            className="surprise-btn mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Stories
          </Link>
        </div>
      </main>
    );
  }

  const genre = getGenreById(story.genre);
  const siblings = getStoriesByGenre(story.genre);
  const currentIndex = siblings.findIndex((s) => s.id === story.id);
  const nextStory = siblings[(currentIndex + 1) % siblings.length];
  const activeFont = FONT_SIZES.find((f) => f.id === fontSize) || FONT_SIZES[1];

  return (
    <main className="min-h-[calc(100vh-68px)] bg-white pb-16 pt-5 sm:pt-7">
      <div className="mx-auto max-w-[820px] px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#6A648A] sm:text-sm">
          <Link to="/" className="transition-colors hover:text-[#1E1B3A]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A59EC0]" aria-hidden="true" />
          <Link to={`/stories?genre=${story.genre}`} className="transition-colors hover:text-[#1E1B3A]">
            Stories
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#A59EC0]" aria-hidden="true" />
          <span className="truncate text-[#1E1B3A]" aria-current="page">
            {story.title}
          </span>
        </nav>

        {/* Top Reader Toolbar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/stories?genre=${story.genre}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DFDBE9] bg-white px-4 py-2 text-sm font-bold text-[#1E1B3A] shadow-2xs transition-all hover:-translate-y-0.5 hover:bg-[#F7F4FC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Stories
          </Link>

          {/* Font-Size Toggle */}
          <div
            role="group"
            aria-label="Adjust reading font size"
            className="inline-flex items-center gap-1 rounded-xl border border-[#E4E0EE] bg-[#FBFBFD] p-1"
          >
            <span className="hidden items-center gap-1 pl-2 pr-1 text-xs font-bold text-[#6A648A] sm:inline-flex">
              <Type className="h-3.5 w-3.5" aria-hidden="true" />
              Size
            </span>
            {FONT_SIZES.map((opt) => {
              const selected = opt.id === fontSize;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontSize(opt.id)}
                  aria-label={opt.ariaLabel}
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-extrabold transition-colors sm:px-3 ${
                    selected
                      ? 'bg-[#1E1B3A] text-white shadow-xs'
                      : 'text-[#4A446B] hover:bg-[#ECE7F8] hover:text-[#1E1B3A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Story Card Container */}
        <article className="mt-5 overflow-hidden rounded-3xl border-[1.5px] border-[#E7E3F1] bg-white shadow-[0_12px_32px_-12px_rgba(30,27,58,0.14)]">
          {/* Illustrated Banner */}
          <div
            className="relative aspect-[16/6.6] w-full overflow-hidden border-b border-[#F0EDF7]"
            style={{ backgroundColor: genre.coverTint }}
          >
            <StoryCover coverId={story.coverId} className="h-full w-full" />
          </div>

          <div className="px-5 py-7 sm:px-10 sm:py-10">
            {/* Genre & Reading Time */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${genre.genreBadge}`}>
                <span aria-hidden="true">{genre.emoji}</span>
                {genre.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F3FA] px-3 py-1 text-xs font-bold text-[#5C567A]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {story.readingTime}
              </span>
            </div>

            {/* Title & Lead */}
            <h1 className="mt-4 font-display text-[1.95rem] font-bold leading-tight text-[#1E1B3A] sm:text-[2.55rem]">
              {story.title}
            </h1>
            <p className="mt-2.5 text-[1rem] font-semibold leading-relaxed text-[#5D577B] sm:text-[1.08rem]">
              {story.summary}
            </p>

            <div className="pastel-rainbow-bar my-6 h-[2.5px] w-24 rounded-full" aria-hidden="true" />

            {/* Story Body */}
            <div className={`space-y-5 font-sans font-medium text-[#2A2644] transition-all duration-150 ${activeFont.className}`}>
              {story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Cozy Takeaway Box */}
            {story.takeaway && (
              <div
                className={`mt-8 rounded-2xl border-[1.5px] px-5 py-4 sm:px-6 sm:py-5 ${genre.cardBg} ${genre.cardBorder}`}
              >
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#4E4870]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Story Note
                </p>
                <p className="mt-1.5 text-[0.98rem] font-bold leading-snug text-[#1E1B3A]">
                  {story.takeaway}
                </p>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0EDF7] pt-6">
              <Link
                to={`/stories?genre=${story.genre}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DFDBE9] bg-white px-5 py-2.5 text-sm font-bold text-[#1E1B3A] transition-colors hover:bg-[#F7F4FC]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Stories
              </Link>

              {nextStory && nextStory.id !== story.id && (
                <Link
                  to={`/stories/${nextStory.id}`}
                  className="surprise-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#1E1B3A]"
                >
                  <span>Next: {nextStory.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
