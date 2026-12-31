import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_BUILDS, FLAGSHIP_PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { CaseStudyModal } from './CaseStudyModal';

export function SelectedWorks() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="works" className="relative bg-[#0F172A] py-24 md:py-32">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#334155] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-kicker mb-3 text-[11px]">Selected Works · 2025–2026</p>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Featured{' '}
              <span className="font-editorial-italic text-[#D4AF37]">Projects</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.65] text-[#CBD5E1]">
            A curated portfolio of end-to-end systems spanning emergency AI, cyber forensics, explainable ML, real-time web tooling, FinTech, and native Android.
          </p>
        </div>

        {/* Executive Deep Slate Navy Bento Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isLead = idx === 0;
            return (
              <article
                key={project.id}
                onClick={() => setSelected(project)}
                className={`group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#334155] bg-[#1E293B] transition-all duration-300 hover:border-[rgba(212,175,55,0.45)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.5),0_0_32px_rgba(212,175,55,0.08)] ${
                  isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <div className={isLead ? 'border-b border-[#334155] md:col-span-6 md:border-b-0 md:border-r' : 'border-b border-[#334155]'}>
                  <ProjectArtwork art={project.art} index={project.index} />
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-7 ${
                    isLead ? 'md:col-span-6 md:p-9' : ''
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-kicker text-[10.5px]">{project.badge}</span>
                      <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1]/75">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-[26px] font-bold leading-tight text-[#FFFFFF] transition-colors duration-200 group-hover:text-[#D4AF37]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-medium text-[#FFFFFF]/80">
                      {project.subtitle}
                    </p>
                    <p className="mt-3.5 text-[14.5px] leading-[1.65] text-[#CBD5E1]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#334155] pt-5">
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#CBD5E1]"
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
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:text-[#D4AF37]"
                      >
                        Case Study <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                      </button>

                      <div className="flex items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.1em] text-[#D4AF37] transition-colors hover:text-[#FFFFFF]"
                          >
                            Live <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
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

        {/* Archive Strip */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between border-b border-[#334155] pb-3.5">
            <h3 className="font-editorial text-2xl font-bold text-[#FFFFFF]">
              Additional <span className="font-editorial-italic text-[#D4AF37]">Archive</span>
            </h3>
            <span className="font-kicker text-[10.5px]">Selected Prototypes</span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2.5 rounded-lg border border-[#334155] bg-[#1E293B] p-6 transition-all duration-300 hover:border-[rgba(212,175,55,0.45)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-editorial text-[18px] font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#D4AF37]">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#CBD5E1] group-hover:text-[#D4AF37]" />
                </div>
                <p className="flex-1 text-[13.5px] leading-[1.65] text-[#CBD5E1]">{item.desc}</p>
                <span className="font-kicker pt-1 text-[10px]">{item.meta}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
