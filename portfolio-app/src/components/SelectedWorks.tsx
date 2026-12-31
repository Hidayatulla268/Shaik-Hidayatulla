import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_BUILDS, FLAGSHIP_PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { CaseStudyModal } from './CaseStudyModal';

export function SelectedWorks() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="works" className="relative bg-[#0B0B0D] py-24 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#242429] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-code mb-3 text-[12px] text-[#B8292F]">
              // Selected Works · 2025–2026
            </p>
            <h2 className="font-heading text-[clamp(2.2rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[#F5F5F7]">
              Featured Projects
            </h2>
          </div>
          <p className="font-body max-w-[440px] text-[15px] leading-[1.6] text-[#8E8E93]">
            Production systems engineered end to end across AI dispatch, cyber forensics, explainable ML, live web tooling, FinTech, and Android.
          </p>
        </div>

        {/* Sharp Bento Project Grid (#141418 + 1px #242429) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isHeroCard = idx === 0;
            return (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#242429] bg-[#141418] transition-colors duration-200 hover:border-[#B8292F] ${
                  isHeroCard ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <div className={isHeroCard ? 'md:col-span-6' : ''}>
                  <ProjectArtwork art={project.art} index={project.index} />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 md:p-7 ${
                    isHeroCard ? 'md:col-span-6' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-code rounded border border-[#B8292F]/40 bg-[#B8292F]/10 px-2.5 py-1 text-[12px] text-[#F5F5F7]">
                        {project.badge}
                      </span>
                      <span className="font-code text-[12px] text-[#8E8E93]">{project.year}</span>
                    </div>

                    <h3 className="font-heading mt-4 text-2xl font-semibold tracking-[-0.02em] text-[#F5F5F7] transition-colors group-hover:text-[#B8292F]">
                      {project.title}
                    </h3>
                    <p className="font-body mt-1 text-[13px] font-medium text-[#F5F5F7]/80">
                      {project.subtitle}
                    </p>
                    <p className="font-body mt-3 text-[14.5px] leading-[1.6] text-[#8E8E93]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#242429] pt-4">
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="font-code rounded border border-[#242429] bg-[#0B0B0D] px-2.5 py-1 text-[12px] text-[#8E8E93]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex flex-wrap items-center justify-between gap-4"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="font-heading inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:text-[#B8292F]"
                      >
                        Case Study <ArrowUpRight className="h-4 w-4 text-[#B8292F]" />
                      </button>

                      <div className="flex items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-code inline-flex items-center gap-1 text-[12px] text-[#B8292F] transition-colors hover:text-[#F5F5F7]"
                          >
                            Live <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-code inline-flex items-center gap-1 text-[12px] text-[#8E8E93] transition-colors hover:text-[#F5F5F7]"
                        >
                          <Github className="h-3.5 w-3.5" /> Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Archive Bento Row */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between border-b border-[#242429] pb-3">
            <h3 className="font-heading text-lg font-semibold text-[#F5F5F7]">
              More Notable Builds
            </h3>
            <span className="font-code text-[12px] text-[#8E8E93]">Archive</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-lg border border-[#242429] bg-[#141418] p-5 transition-colors hover:border-[#B8292F]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-base font-semibold text-[#F5F5F7] transition-colors group-hover:text-[#B8292F]">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93] group-hover:text-[#B8292F]" />
                </div>
                <p className="font-body flex-1 text-[13px] leading-[1.6] text-[#8E8E93]">
                  {item.desc}
                </p>
                <span className="font-code pt-1 text-[12px] text-[#B8292F]">{item.meta}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
