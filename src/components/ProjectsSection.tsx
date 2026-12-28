import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './EditorialIllustrations';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 md:py-24 bg-[#f5f6fa]">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-12">
          <p className="font-mono text-xs text-slate-500 tabular-nums mb-2">
            03 · Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#172554]">
            My Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col transition-colors hover:border-[#172554]/30"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="block w-full text-left rounded-xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
                aria-label={`Inspect details for ${project.title}`}
              >
                <div className="transition-transform duration-200 group-hover:scale-[1.015]">
                  <ProjectArtwork type={project.artworkType} />
                </div>
              </button>

              <div className="mt-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span className="font-mono tabular-nums">{project.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#172554] tracking-tight">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-slate-500 truncate">
                    {project.technologies.join(' · ')}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#172554] hover:text-[#1e3a8a] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] rounded-sm"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 sm:p-6 backdrop-blur-[2px]"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-slate-500 mb-1.5">
                  <span className="font-mono tabular-nums">{selectedProject.index}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedProject.role}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.year}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#172554] tracking-tight"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#172554] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ProjectArtwork type={selectedProject.artworkType} />

            <p className="mt-6 text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedProject.fullDescription}
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <h4 className="font-display text-sm font-semibold text-[#172554] mb-3">
                Key Focus Areas
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#172554] shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-600">
                Technologies: {selectedProject.technologies.join(' · ')}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg bg-[#172554] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#172554] focus-visible:ring-offset-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
