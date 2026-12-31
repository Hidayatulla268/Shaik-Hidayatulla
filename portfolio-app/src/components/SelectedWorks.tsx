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
  const rowRefs = useRef<Array<HTMLElement | null>>([]);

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
      { rootMargin: '-30% 0px -40% 0px', threshold: [0.25, 0.5] }
    );
    rowRefs.current.forEach((el) => {
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    setPresenterState(selected ? 'active' : 'idle');
  }, [selected]);

  const jumpTo = (idx: number) => {
    setActiveIndex(idx);
    rowRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="works" className="relative bg-[#060506] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C44841]">
              Selected Works · 2025–2026
            </p>
            <h2 className="font-editorial text-[clamp(2.6rem,5.4vw,4.5rem)] font-medium leading-[0.96] tracking-[-0.02em] text-[#F5F0E8]">
              Flagship <span className="italic text-[#C44841]">Engineering</span>
            </h2>
          </div>
          <p className="max-w-[430px] font-editorial text-xl italic leading-snug text-[#9E968F]">
            Eight production systems spanning emergency AI, forensics, explainable ML, live SaaS, and native Android. Click any work for its case study.
          </p>
        </div>

        {/* Sticky Editorial Presenter (Left) + Airy Project Index Feed (Right) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* LEFT STICKY STAGE */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24 space-y-6">
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-sm border border-white/[0.08] bg-[#060506]">
                <PresenterMedia
                  media={PROJECTS_PRESENTER_MEDIA}
                  state={presenterState}
                  alt="Shaik Hidayatulla presenting selected engineering works"
                  fitClass="object-cover"
                  objectPositionClass="object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background: 'linear-gradient(to top, #060506 8%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between">
                  <span className="font-editorial text-sm italic text-[#F5F0E8]/85">
                    {presenterState === 'active' ? 'Presenting project' : 'On stage'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPresenterState((s) => (s === 'idle' ? 'active' : 'idle'))}
                    className="rounded-full border border-white/20 bg-[#060506]/80 px-3 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#F5F0E8]/85 transition-colors hover:border-[#C44841] hover:text-[#F5F0E8]"
                  >
                    {presenterState === 'active' ? 'Rest' : 'Gesture'}
                  </button>
                </div>
              </div>

              {/* Clean Italic Active Caption + Index Rail */}
              <div className="border-t border-[#9B2C2C]/45 pt-4">
                <div className="mb-3 flex items-center justify-between">
                  {FLAGSHIP_PROJECTS.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpTo(i)}
                      className={`font-mono text-[10px] transition-colors ${
                        i === activeIndex
                          ? 'text-[#C44841] underline underline-offset-4'
                          : 'text-[#6C6560] hover:text-[#F5F0E8]'
                      }`}
                      title={p.title}
                    >
                      {p.index}
                    </button>
                  ))}
                </div>
                <h3 className="font-editorial text-2xl font-medium italic text-[#F5F0E8]">
                  {activeProject.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#C44841]">
                  {activeProject.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#9E968F]">
                  {activeProject.commentary}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT — Editorial Project Gallery */}
          <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-8">
            {FLAGSHIP_PROJECTS.map((project, idx) => {
              const active = idx === activeIndex;
              return (
                <article
                  key={project.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-idx={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setSelected(project)}
                  className="group cursor-pointer py-8 transition-colors duration-300 md:py-10"
                >
                  <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                    {/* 16:9 Artwork */}
                    <div
                      className={`overflow-hidden rounded-sm border transition-colors duration-300 md:col-span-5 ${
                        active ? 'border-[#9B2C2C]/70' : 'border-white/[0.08] group-hover:border-[#9B2C2C]/50'
                      }`}
                    >
                      <ProjectArtwork art={project.art} index={project.index} />
                    </div>

                    {/* Crisp Italic Copy */}
                    <div className="flex flex-col justify-between md:col-span-7">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span className="text-[#C44841]">{project.badge}</span>
                        <span className="text-[#6C6560]">{project.year}</span>
                      </div>

                      <h3 className="mt-2 font-editorial text-3xl font-medium leading-tight text-[#F5F0E8] transition-colors duration-300 group-hover:text-[#C44841] md:text-[2.2rem]">
                        <span className="italic">{project.title}</span>
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#9E968F]">{project.summary}</p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[10px] text-[#6C6560]">
                          {project.stack.slice(0, 4).join(' · ')}
                        </span>

                        <div
                          className="flex items-center gap-4"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-editorial text-base italic text-[#C44841] transition-colors hover:text-[#F5F0E8]"
                            >
                              Live <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-editorial text-base italic text-[#9E968F] transition-colors hover:text-[#F5F0E8]"
                          >
                            <Github className="h-3.5 w-3.5" /> Source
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

        {/* Clean Archive Row */}
        <div className="mt-20">
          <p className="mb-6 font-editorial text-2xl italic text-[#F5F0E8]">
            Further Archive <span className="text-[#C44841]">Builds</span>
          </p>
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-editorial text-xl italic text-[#F5F0E8] transition-colors group-hover:text-[#C44841]">
                    {item.title}
                  </h4>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#6C6560] transition-colors group-hover:text-[#C44841]" />
                </div>
                <p className="text-xs leading-relaxed text-[#9E968F]">{item.desc}</p>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#C44841]/85">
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
