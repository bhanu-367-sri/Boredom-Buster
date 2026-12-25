import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  const { title, subtitle, path, cardClass, arrowBg, Illustration } = category;

  return (
    <Link
      to={path}
      className={`group relative flex min-h-[146px] items-center gap-4 rounded-2xl border-[1.5px] px-5 py-5 transition-all duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-3 focus-visible:ring-[#1E1B3A]/20 sm:min-h-[182px] sm:gap-6 sm:px-7 sm:py-6 ${cardClass}`}
    >
      {/* Cute pastel SVG illustration */}
      <div className="flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.04]">
        <Illustration className="h-24 w-24 sm:h-[118px] sm:w-[132px]" />
      </div>

      {/* Text content */}
      <div className="flex flex-1 flex-col justify-center pr-6 sm:pr-6">
        <h2 className="font-display text-[1.5rem] font-bold leading-tight text-[#1E1B3A] sm:text-[1.85rem]">
          {title}
        </h2>
        <p className="mt-1.5 text-[0.87rem] font-semibold leading-snug text-[#3D385B] sm:text-[0.95rem]">
          {subtitle}
        </p>
      </div>

      {/* Circular colored arrow badge */}
      <span
        aria-hidden="true"
        className={`absolute bottom-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm transition-transform duration-200 group-hover:translate-x-0.5 sm:bottom-4 sm:right-4 sm:h-9 sm:w-9 ${arrowBg}`}
      >
        <ArrowRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={2.6} />
      </span>
    </Link>
  );
}
