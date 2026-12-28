import React, { useState } from 'react';
import { SKILLS, SKILL_FILTERS, SkillCategory, SkillItem } from '../data/portfolioData';

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  const visibleSkills =
    activeFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  const selectedSkill: SkillItem | undefined =
    visibleSkills.find((s) => s.id === selectedSkillId) ?? visibleSkills[0];

  const handleFilterChange = (category: SkillCategory) => {
    setActiveFilter(category);
    const nextList =
      category === 'all'
        ? SKILLS
        : SKILLS.filter((skill) => skill.category === category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(nextList[0].id);
    }
  };

  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-white border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs text-slate-500 tabular-nums mb-2">
              02 · Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172554]">
              My Skills
            </h2>
          </div>

          {/* Functional segmented filter control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#f5f6fa] p-1 border border-slate-200/80 w-fit"
          >
            {SKILL_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] ${
                    isActive
                      ? 'bg-[#172554] text-white'
                      : 'text-slate-600 hover:text-[#172554]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-elevation skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSkills.map((skill) => {
            const isSelected = selectedSkill?.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                className={`text-left rounded-xl p-6 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] ${
                  isSelected
                    ? 'bg-[#eef4ff] border border-[#172554]/30'
                    : 'bg-[#f5f6fa] border border-slate-200/80 hover:border-slate-300 hover:bg-[#f0f4fc]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="text-xs font-medium text-slate-500">
                    {skill.categoryLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`font-mono text-xs font-medium tabular-nums ${
                      isSelected ? 'text-[#172554]' : 'text-slate-400'
                    }`}
                  >
                    {skill.symbol}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#172554] mb-2">
                  {skill.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {skill.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Quiet hairline-separated detail line for the selected skill */}
        {selectedSkill && (
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className="text-sm font-semibold text-[#172554]">
                {selectedSkill.name}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-xs font-medium text-slate-500">
                {selectedSkill.categoryLabel}
              </span>
            </div>
            <p className="text-sm text-slate-700 sm:text-right max-w-xl">
              {selectedSkill.application}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
