import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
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
  const hoverLockRef = useRef(false);

  const activeProject = FLAGSHIP_PROJECTS[activeIndex];

  // Track which project card is centered while scrolling — smooth brief updates, NO jarring video swapping
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (hoverLockRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = Number((visible[0].target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) setActiveIndex(idx);
        }
      },
      {
        rootMargin: '-28% 0px -36% 0px',
        threshold: [0.3, 0.55, 0.8],
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Only cue the presenting gesture clip during deliberate focus (opening a case study modal)
  useEffect(() => {
    setPresenterState(selected ? 'active' : 'idle');
  }, [selected]);

  const jumpToProject = (idx: number) => {
    setActiveIndex(idx);
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // Linear-style magnetic cursor spotlight on project cards
  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="works" className="relative bg-[#070709] py-24 lg:py-32">
      {/* Section Header */}
      <div className="mx-auto mb-14 max-w-[1380px] px-6 lg:px-10">
        <div className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-[#9B2C2C]/40 to-transparent" />
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-[#B23A3A] to-transparent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B23A3A]">
                Selected Works · 2025–2026
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#F5F3F0]">
              Flagship{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(120deg, #F5F3F0 0%, #D1524C 55%, #9B2C2C 100%)',
                }}
              >
                Engineering
              </span>
            </h2>
          </div>
          <p className="max-w-[460px] text-[15px] leading-relaxed text-[#A39E99]">
            Scroll through the showcase or select any project index to inspect its engineering brief. Click any card for the complete problem–solution case study.
          </p>
        </div>
      </div>

      {/* Main Split: Clean Sticky Studio Presenter (Left) + Spotlight 16:9 Feed (Right) */}
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* LEFT — Sticky Studio Stage + Unobstructed Commentary Panel Underneath */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-24 flex flex-col gap-5">
            {/* Architectural Portrait Stage (Zero Overlapping Text!) */}
            <div className="relative mx-auto w-full max-w-[360px]">
              {/* Subtle ambient brick-red backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-[55px]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(155, 44, 44, 0.24) 0%, transparent 70%)',
                }}
              />

              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0E] shadow-[0_32px_80px_rgba(0,0,0,0.75)]">
                {/* Crisp top accent hairline */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#B23A3A]/75 to-transparent" />

                <PresenterMedia
                  media={PROJECTS_PRESENTER_MEDIA}
                  state={presenterState}
                  alt="Shaik Hidayatulla presenting selected engineering works"
                  fitClass="object-cover"
                  objectPositionClass="object-top"
                  veilTransition
                />

                {/* Soft bottom obsidian blend */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
                  style={{
                    background: 'linear-gradient(to top, #070709 10%, rgba(7,7,9,0.45) 48%, transparent 100%)',
                  }}
                />

                {/* Minimal status footer inside frame */}
                <div className="absolute inset-x-4 bottom-3.5 z-20 flex items-center justify-between">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#F5F3F0]/75">
                    {presenterState === 'active' ? 'Presenting Case Study' : 'Shaik Hidayatulla'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPresenterState((s) => (s === 'idle' ? 'active' : 'idle'))}
                    className="rounded-full border border-white/15 bg-[#070709]/70 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F3F0]/85 backdrop-blur-md transition-colors hover:border-[#B23A3A] hover:text-[#F5F3F0]"
                  >
                    {presenterState === 'active' ? 'Rest' : 'Present'}
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Live Project Brief Card Below Presenter */}
            <div className="mx-auto w-full max-w-[360px] rounded-xl border border-white/[0.08] bg-[#111115]/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              {/* Interactive Project Index Selector Rail (01..08) */}
              <div className="mb-4 flex items-center justify-between gap-1 border-b border-white/[0.06] pb-3">
                {FLAGSHIP_PROJECTS.map((p, i) => {
                  const current = i === activeIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => jumpToProject(i)}
                      className={`relative rounded px-1.5 py-1 font-mono text-[10px] transition-colors ${
                        current ? 'text-[#F5F3F0]' : 'text-[#6E6A66] hover:text-[#A39E99]'
                      }`}
                      title={p.title}
                    >
                      {current && (
                        <motion.span
                          layoutId="project-rail-pill"
                          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          className="absolute inset-0 rounded bg-[#9B2C2C]"
                        />
                      )}
                      <span className="relative z-10">{p.index}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#F5F3F0]">
                      {activeProject.title}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B23A3A]">
                      {activeProject.year}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A39E99]">
                    {activeProject.role}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#A39E99]">
                    {activeProject.commentary}
                  </p>
                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                    <span className="font-mono text-[10px] text-[#F5F3F0]/85">
                      {activeProject.impactHeadline}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelected(activeProject)}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B23A3A] transition-colors hover:text-[#F5F3F0]"
                    >
                      Inspect <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* RIGHT — 16:9 Project Showcase Feed with Magnetic Spotlight */}
        <div className="flex flex-col gap-7 lg:col-span-7">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-idx={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                onMouseMove={handleCardMouseMove}
                onMouseEnter={() => {
                  hoverLockRef.current = true;
                  setActiveIndex(idx);
                }}
                onMouseLeave={() => {
                  hoverLockRef.current = false;
                }}
                onClick={() => setSelected(project)}
                className={`spotlight-card group relative cursor-pointer overflow-hidden rounded-2xl border bg-[#111115] transition-all duration-300 ${
                  isActive
                    ? 'border-[#9B2C2C]/60 shadow-[0_24px_70px_rgba(0,0,0,0.72),0_0_32px_rgba(155,44,44,0.12)]'
                    : 'border-white/[0.06] hover:border-[#9B2C2C]/45'
                }`}
              >
                <ProjectArtwork art={project.art} index={project.index} />

                <div className="relative z-10 p-6 sm:p-7">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded border border-[#9B2C2C]/40 bg-[#9B2C2C]/14 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3F0]/90">
                      {project.badge}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6A66]">
                      {project.category} · {project.year}
                    </span>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F3F0] transition-colors group-hover:text-[#D1524C]">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-[#A39E99]">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A39E99] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-[#B23A3A] group-hover:bg-[#9B2C2C] group-hover:text-[#F5F3F0]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A39E99]">{project.summary}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.06] bg-white/[0.025] px-2.5 py-0.5 font-mono text-[10px] text-[#A39E99]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-[#B23A3A] transition-colors hover:text-[#F5F3F0]"
                        >
                          Live <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#A39E99] transition-colors hover:text-[#F5F3F0]"
                      >
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Compact Archive Strip */}
      <div className="mx-auto mt-20 max-w-[1380px] px-6 lg:px-10">
        <div className="mb-7 flex items-center gap-4">
          <Layers className="h-4 w-4 text-[#B23A3A]" />
          <h3 className="font-display text-lg font-bold text-[#F5F3F0]">More Notable Builds</h3>
          <span className="h-px flex-1 bg-gradient-to-r from-[#9B2C2C]/40 to-transparent" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHIVE_BUILDS.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-[#111115] p-5 transition-all hover:-translate-y-1 hover:border-[#9B2C2C]/50"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-base font-bold text-[#F5F3F0] transition-colors group-hover:text-[#D1524C]">
                  {item.title}
                </h4>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6E6A66] transition-colors group-hover:text-[#B23A3A]" />
              </div>
              <p className="flex-1 text-xs leading-relaxed text-[#A39E99]">{item.desc}</p>
              <span className="pt-1 font-mono text-[10px] text-[#B23A3A]/90">{item.meta}</span>
            </a>
          ))}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
