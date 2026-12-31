import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_BUILDS, FLAGSHIP_PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { CaseStudyModal } from './CaseStudyModal';

export function SelectedWorks() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="works" className="relative bg-[#090606] py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2453F]">
              Selected Works · 2025–2026
            </p>
            <h2 className="font-grotesk text-[clamp(2.3rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-[#F4EFEA]">
              Featured{' '}
              <span className="font-accent text-[clamp(2.7rem,5.2vw,4.5rem)] font-normal text-[#C2453F]">
                Projects
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm leading-relaxed text-[#9F9590]">
            A curated selection of systems built end to end — spanning emergency response, cyber forensics, explainable ML, live web tooling, FinTech, and native Android.
          </p>
        </div>

        {/* Full-Width Alternating Editorial Rows (zero disconnected cutouts!) */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className="group cursor-pointer py-12 transition-colors duration-300 md:py-16"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* 16:9 Artwork Plate */}
                  <div
                    className={`overflow-hidden rounded-md border border-white/[0.08] transition-colors duration-300 group-hover:border-[#9E2A2B]/65 lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectArtwork art={project.art} index={project.index} />
                  </div>

                  {/* Clean Open Editorial Copy */}
                  <div
                    className={`flex flex-col justify-center lg:col-span-6 ${
                      reversed ? 'lg:order-1 lg:pr-6' : 'lg:order-2 lg:pl-6'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                      <span className="text-[#C2453F]">{project.index}</span>
                      <span className="text-white/20">/</span>
                      <span className="text-[#9F9590]">{project.badge}</span>
                      <span className="ml-auto text-[#6C635E]">{project.year}</span>
                    </div>

                    <h3 className="mt-3 font-grotesk text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-[-0.025em] text-[#F4EFEA] transition-colors duration-200 group-hover:text-[#C2453F]">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#F4EFEA]/80">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.76] text-[#9F9590]">
                      {project.summary}
                    </p>

                    <div className="mt-5 font-mono text-[10.5px] text-[#6C635E]">
                      {project.stack.join(' · ')}
                    </div>

                    <div
                      className="mt-7 flex flex-wrap items-center gap-5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1.5 border-b border-[#C2453F]/70 pb-0.5 text-sm font-medium text-[#F4EFEA] transition-colors hover:border-[#C2453F] hover:text-[#C2453F]"
                      >
                        Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C2453F] transition-colors hover:text-[#F4EFEA]"
                        >
                          Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9F9590] transition-colors hover:text-[#F4EFEA]"
                      >
                        <Github className="h-3.5 w-3.5" /> Source
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Archive Strip */}
        <div className="mt-20">
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h3 className="font-grotesk text-xl font-semibold text-[#F4EFEA]">
              Additional{' '}
              <span className="font-accent text-2xl font-normal text-[#C2453F]">Archive</span>
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C635E]">
              More Builds
            </span>
          </div>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-grotesk text-base font-semibold text-[#F4EFEA] transition-colors group-hover:text-[#C2453F]">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6C635E] transition-colors group-hover:text-[#C2453F]" />
                </div>
                <p className="flex-1 text-xs leading-relaxed text-[#9F9590]">{item.desc}</p>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#C2453F]/85">
                  {item.meta}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
