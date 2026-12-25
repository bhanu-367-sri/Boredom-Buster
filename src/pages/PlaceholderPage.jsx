import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { LightningLogo } from '../components/Illustrations';

export default function PlaceholderPage({ category, isAbout = false }) {
  if (isAbout) {
    return (
      <main className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[780px] flex-col items-center justify-center px-4 py-14 text-center sm:px-6">
        <div className="w-full rounded-2xl border-[1.5px] border-[#DDD5F2] bg-[#FAF8FF] p-8 shadow-[0_10px_28px_-10px_rgba(156,120,224,0.2)] sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
            <LightningLogo className="h-10 w-10" />
          </div>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#CBBCEB] bg-[#E4D9FB] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#5B359F]">
            <Sparkles className="h-3.5 w-3.5" />
            About Boredom Buster
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#1E1B3A] sm:text-4xl">
            Small joys, zero boredom
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-base font-medium leading-relaxed text-[#433E63]">
            Boredom Buster is a cheerful corner of the web designed for quick breaks, playful
            challenges, and relaxing moments. Stories, Mini Games, Puzzles, and Sudoku are being
            built next!
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="surprise-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-[#1E1B3A]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const { title, subtitle, cardClass, badgeClass, Illustration, placeholderTagline } = category;

  return (
    <main className="mx-auto flex min-h-[calc(100vh-68px)] max-w-[780px] flex-col items-center justify-center px-4 py-14 text-center sm:px-6">
      <div className={`w-full rounded-2xl border-[1.5px] p-8 sm:p-12 ${cardClass}`}>
        <div className="mx-auto flex justify-center">
          <Illustration className="h-28 w-32 sm:h-32 sm:w-36" />
        </div>

        <span
          className={`mt-5 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wide ${badgeClass}`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Coming Soon
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold text-[#1E1B3A] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-1.5 text-base font-semibold text-[#3D385B]">{subtitle}</p>
        <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-[#4E4870] sm:text-[0.95rem]">
          {placeholderTagline}
        </p>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-[#1E1B3A]/15 bg-white px-6 py-2.5 text-sm font-bold text-[#1E1B3A] shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
