import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_BUILDS, FLAGSHIP_PROJECTS, type ProjectItem } from '../data/projects';
import { PROJECTS_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia, type PresenterState } from './PresenterMedia';
import { ProjectArtwork } from './ProjectArtwork';
import { CaseStudyModal } from './CaseStudyModal';

export function SelectedWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [presenterState, setPresenterState] = useState<PresenterState>('idle');
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const activeProject = FLAGSHIP_PROJECTS[activeIndex];

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) {
          const idx = Number((visible.target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) setActiveIndex(idx);
        }
      },
      { rootMargin: '-28% 0px -38% 0px', threshold: [0.25, 0.5] }
    );
    cardRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setPresenterState(selected ? 'active' : 'idle');
  }, [selected]);

  const jumpTo = (idx: number) => {
    setActiveIndex(idx);
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="works" className="relative bg-[#08080A] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C94942]">
              Selected Works · 2025–2026
            </p>
            <h2 className="font-grotesk text-[clamp(2.3rem,4.6vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F4F1EC]">
              Flagship{' '}
              <span className="font-accent text-[clamp(2.7rem,5.2vw,4.35rem)] font-normal text-[#C94942]">
                Projects
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-sm leading-relaxed text-[#9D9690]">
            Seven production systems spanning emergency AI, cyber forensics, explainable ML, real-time Google Meet tooling, FinTech, Android overlays, and campus ERP.
          </p>
        </div>

        {/* Sticky Presenter Column (Left) + Architectural Project Cards (Right) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT — Sticky Studio Presenter */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 space-y-4">
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#0F0E10]">
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#A32C2C] to-transparent" />
                <PresenterMedia
                  media={PROJECTS_PRESENTER_MEDIA}
                  state={presenterState}
                  alt="Shaik Hidayatulla presenting selected projects"
                  fitClass="object-cover"
                  objectPositionClass="object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background: 'linear-gradient(to top, #08080A 8%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#F4F1EC]/80">
                    {presenterState === 'active' ? 'Presenting' : 'Overview'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPresenterState((s) => (s === 'idle' ? 'active' : 'idle'))}
                    className="rounded border border-white/20 bg-[#08080A]/80 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#F4F1EC] transition-colors hover:border-[#C94942]"
                  >
                    {presenterState === 'active' ? 'Rest' : 'Gesture'}
                  </button>
                </div>
              </div>

              {/* Clean Live Brief Panel */}
              <div className="rounded-lg border border-white/[0.08] bg-[#0F0E10] p-5">
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                  {FLAGSHIP_PROJECTS.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpTo(i)}
                      className={`rounded px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        i === activeIndex
                          ? 'bg-[#A32C2C] text-[#F4F1EC]'
                          : 'text-[#68625E] hover:text-[#F4F1EC]'
                      }`}
                      title={p.title}
                    >
                      {p.index}
                    </button>
                  ))}
                </div>
                <h3 className="font-grotesk text-lg font-bold text-[#F4F1EC]">
                  {activeProject.title}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C94942]">
                  {activeProject.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#9D9690]">
                  {activeProject.commentary}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(activeProject)}
                  className="mt-3.5 inline-flex items-center gap-1 font-grotesk text-xs font-medium text-[#C94942] transition-colors hover:text-[#F4F1EC]"
                >
                  Open Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Architectural Bento Project Cards */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            {FLAGSHIP_PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-idx={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setSelected(project)}
                  className={`group cursor-pointer overflow-hidden rounded-lg border bg-[#0F0E10] transition-colors duration-200 ${
                    active
                      ? 'border-[#A32C2C]/70'
                      : 'border-white/[0.08] hover:border-[#A32C2C]/55'
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-5">
                      <ProjectArtwork art={project.art} index={project.index} />
                    </div>

                    <div className="flex flex-col justify-between p-6 md:col-span-7">
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                          <span className="text-[#C94942]">{project.badge}</span>
                          <span className="text-[#68625E]">{project.year}</span>
                        </div>

                        <h3 className="mt-2 font-grotesk text-2xl font-bold tracking-tight text-[#F4F1EC] transition-colors group-hover:text-[#C94942]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#9D9690]">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded border border-white/[0.08] bg-[#141214] px-2 py-0.5 font-mono text-[10px] text-[#9D9690]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div
                          className="flex items-center gap-3.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-grotesk text-xs font-medium text-[#C94942] transition-colors hover:text-[#F4F1EC]"
                            >
                              Live <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-grotesk text-xs font-medium text-[#9D9690] transition-colors hover:text-[#F4F1EC]"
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
        </div>

        {/* Archive Row */}
        <div className="mt-20">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-3">
            <h3 className="font-grotesk text-lg font-semibold text-[#F4F1EC]">
              More Notable{' '}
              <span className="font-accent text-2xl font-normal text-[#C94942]">Builds</span>
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#68625E]">
              Archive
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-lg border border-white/[0.08] bg-[#0F0E10] p-5 transition-colors hover:border-[#A32C2C]/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-grotesk text-sm font-semibold text-[#F4F1EC] transition-colors group-hover:text-[#C94942]">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#68625E] group-hover:text-[#C94942]" />
                </div>
                <p className="flex-1 text-xs leading-relaxed text-[#9D9690]">{item.desc}</p>
                <span className="font-mono text-[9.5px] text-[#C94942]/90">{item.meta}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
