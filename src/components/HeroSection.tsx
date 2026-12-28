import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { ACADEMIC_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import { HeroVisualCard } from './EditorialIllustrations';

export function HeroSection() {
  return (
    <section
      id="home"
      className="bg-gradient-to-b from-[#dbeafe] via-[#e8f0fe] to-[#f5f6fa] border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-14 pb-12 md:pt-20 md:pb-16">
        {/* Split-screen hero with equal-height alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="text-base font-medium text-slate-700 mb-3">
              {PROFILE.greeting}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-[#172554] leading-[1.05]">
              {PROFILE.fullName}
            </h1>
            <h2 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-slate-800 leading-snug">
              {PROFILE.headline}
            </h2>
            <p className="mt-5 max-w-xl text-base sm:text-lg text-slate-700 leading-relaxed">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-lg bg-[#172554] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
              >
                Know More
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#172554] hover:text-[#1e3a8a] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] rounded-sm py-1"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <HeroVisualCard />
          </div>
        </div>

        {/* Full-width summary strip directly below the hero split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-slate-300/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {ACADEMIC_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-slate-600">
                {item.label}
              </span>
              <span className="text-sm font-semibold text-[#172554] leading-snug">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
