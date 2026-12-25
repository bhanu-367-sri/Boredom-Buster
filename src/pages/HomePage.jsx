import React from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import { SparkleAccentsLeft, SparkleAccentsRight } from '../components/Illustrations';
import { CATEGORIES } from '../data/categories';
import { getRandomSurpriseRoute } from '../utils/surprise';

export default function HomePage() {
  const navigate = useNavigate();

  function handleSurpriseMe() {
    navigate(getRandomSurpriseRoute());
  }

  return (
    <main className="relative min-h-[calc(100vh-68px)] bg-white">
      <section className="mx-auto max-w-[1000px] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:pt-16">
        {/* Hero Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative inline-flex items-center justify-center">
            <SparkleAccentsLeft className="animate-float-slow pointer-events-none -mr-1 h-16 w-12 shrink-0 sm:-mr-0.5 sm:h-24 sm:w-16" />

            <h1 className="relative select-none font-display text-[2.25rem] font-bold leading-none tracking-[0.01em] sm:text-[3.35rem] lg:text-[3.7rem]">
              {/* Soft pastel rainbow offset shadow layer */}
              <span
                aria-hidden="true"
                className="hero-title-shadow pointer-events-none absolute inset-0 translate-x-[2px] translate-y-[4px] whitespace-nowrap sm:translate-x-[3px] sm:translate-y-[5px]"
              >
                Boredom Buster
              </span>
              {/* Main crisp white letters with bold dark-navy outline */}
              <span className="hero-title-front relative whitespace-nowrap">
                Boredom Buster
              </span>
            </h1>

            <SparkleAccentsRight className="animate-float-delayed pointer-events-none -ml-1 h-16 w-12 shrink-0 sm:-ml-0.5 sm:h-24 sm:w-16" />
          </div>

          <p className="mt-3 max-w-[260px] text-[1.02rem] font-semibold leading-snug text-[#272343] sm:mt-4 sm:max-w-xl sm:text-[1.12rem]">
            Instant cure for boring days. What are you in the mood for?
          </p>

          {/* Mobile-only prominent Surprise Me! button (matching mobile mockup) */}
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="surprise-btn mt-5 cursor-pointer rounded-xl px-7 py-2.5 text-[0.98rem] font-bold text-[#1E1B3A] lg:hidden"
          >
            Surprise Me!
          </button>
        </div>

        {/* 2x2 Category Card Grid (desktop/tablet) / 1-column stack (mobile) */}
        <div
          aria-label="Activity categories"
          className="mx-auto mt-8 grid max-w-[920px] grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 md:gap-7"
        >
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </main>
  );
}
