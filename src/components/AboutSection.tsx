import React from 'react';
import { ABOUT_DETAILS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-24 bg-[#f5f6fa]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: section title */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-slate-500 tabular-nums mb-2">
              01 · Introduction
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172554]">
              About Me
            </h2>
          </div>

          {/* Right column: editorial prose and unboxed structured details */}
          <div className="lg:col-span-8">
            <p className="max-w-[65ch] text-base sm:text-lg text-slate-700 leading-[1.7]">
              {PROFILE.aboutParagraph}
            </p>

            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-slate-200 pt-8">
              {ABOUT_DETAILS.map((detail) => (
                <div key={detail.label} className="flex flex-col gap-1.5">
                  <dt className="text-xs font-medium text-slate-500">
                    {detail.label}
                  </dt>
                  <dd className="text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
