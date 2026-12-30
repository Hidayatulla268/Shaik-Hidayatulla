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
  const settleTimerRef = useRef<number | null>(null);
  const relaxTimerRef = useRef<number | null>(null);
  const lastSwitchAtRef = useRef(0);
  const presenterStateRef = useRef<PresenterState>('idle');

  useEffect(() => {
    presenterStateRef.current = presenterState;
  }, [presenterState]);

  const activeProject = FLAGSHIP_PROJECTS[activeIndex];

  /**
   * Smoothly queues a presenter clip transition instead of cutting abruptly mid-scroll.
   * Waits for the user to linger on a card (650ms scroll / 240ms hover) and respects a
   * 4.5s minimum dwell time so transitions always feel calm and cinematic.
   */
  const scheduleGesture = (idx: number, delayMs: number) => {
    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(() => {
      const nextState: PresenterState = idx % 2 === 0 ? 'active' : 'walk';
      const now = Date.now();
      if (nextState !== presenterStateRef.current && now - lastSwitchAtRef.current < 4500) {
        return;
      }
      if (nextState !== presenterStateRef.current) {
        lastSwitchAtRef.current = now;
        setPresenterState(nextState);
      }
      if (relaxTimerRef.current) window.clearTimeout(relaxTimerRef.current);
      relaxTimerRef.current = window.setTimeout(() => {
        lastSwitchAtRef.current = Date.now();
        setPresenterState('idle');
      }, 8500);
    }, delayMs);
  };

  useEffect(() => {
    return () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      if (relaxTimerRef.current) window.clearTimeout(relaxTimerRef.current);
    };
  }, []);

  // Track which project card is in the middle band of the viewport while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (hoverLockRef.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = Number((visible[0].target as HTMLElement).dataset.idx);
          if (!Number.isNaN(idx)) {
            setActiveIndex(idx);
            scheduleGesture(idx, 650);
          }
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

  return (
    <section id="works" className="relative bg-[#070709] py-24 lg:py-32">
      {/* Subtle section top divider */}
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
            Scroll or hover any showcase card to inspect its live brief beside the presenter. Click any project to open the full problem–solution case study.
          </p>
        </div>
      </div>

      {/* Main Split: Sticky Full-Body Presenter (Left) + 16:9 Project Feed (Right) */}
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* LEFT — Sticky Full-Body Presenter Stage */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-[10vh] flex h-[82vh] flex-col justify-end">
            <div className="relative flex h-full w-full items-end justify-start">
              {/* Dynamic Brick-Red Radial Backlight reacting to active project */}
              <motion.div
                aria-hidden="true"
                animate={{
                  y: (activeIndex % 3 - 1) * 18,
                  scale: activeIndex % 2 === 0 ? 1.02 : 0.96,
                  opacity: 0.95,
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute bottom-10 left-4 h-[76%] w-[86%] rounded-full blur-[60px]"
                style={{
                  background:
                    'radial-gradient(circle at 46% 48%, rgba(155, 44, 44, 0.30) 0%, rgba(155, 44, 44, 0.22) 32%, transparent 72%)',
                }}
              />

              {/* Full-Body projects-presenter with subtle focus-shift toward active card */}
              <motion.div
                animate={{
                  x: activeIndex % 2 === 0 ? 4 : 10,
                  rotateY: activeIndex % 2 === 0 ? 2.5 : 4.5,
                  scale: 1.01,
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full max-w-[420px] origin-bottom"
              >
                <div className="presenter-mask-full relative h-full w-full overflow-hidden">
                  <PresenterMedia
                    media={PROJECTS_PRESENTER_MEDIA}
                    state={selected ? 'active' : presenterState}
                    alt="Shaik Hidayatulla presenting selected engineering works"
                    fitClass="object-contain"
                    objectPositionClass="object-bottom"
                  />
                </div>

                {/* Required bottom gradient mask */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
                  style={{
                    background: 'linear-gradient(to top, #070709 6%, rgba(7,7,9,0.45) 36%, transparent 100%)',
                  }}
                />
                {/* Soft radial edge vignette blending studio walls invisibly into #070709 */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 82% at 50% 46%, transparent 44%, rgba(7,7,9,0.88) 100%)',
                  }}
                />
              </motion.div>

              {/* Live Brick-Red Accented Commentary Badge */}
              <div className="absolute bottom-8 right-0 z-20 w-[260px] xl:w-[290px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-[#9B2C2C]/45 bg-[#111115]/90 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B23A3A] shadow-[0_0_8px_#B23A3A]" />
                        Now Viewing · {activeProject.index}
                      </span>
                      <span className="font-mono text-[10px] text-[#6E6A66]">
                        {activeIndex + 1}/{FLAGSHIP_PROJECTS.length}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold tracking-tight text-[#F5F3F0]">
                      {activeProject.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A39E99]">
                      {activeProject.role}
                    </p>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#A39E99]">
                      {activeProject.commentary}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activeProject.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[#9B2C2C]/35 bg-[#9B2C2C]/12 px-2 py-0.5 font-mono text-[9.5px] text-[#F5F3F0]/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3 border-t border-white/[0.06] pt-2.5 font-mono text-[10px] font-medium text-[#F5F3F0]">
                      <span className="text-[#B23A3A]">Impact:</span> {activeProject.impactHeadline}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — 16:9 Project Showcase Feed */}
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
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => {
                  hoverLockRef.current = true;
                  setActiveIndex(idx);
                  scheduleGesture(idx, 240);
                }}
                onMouseLeave={() => {
                  hoverLockRef.current = false;
                }}
                onClick={() => setSelected(project)}
                className={`group cursor-pointer overflow-hidden rounded-2xl border bg-[#111115] transition-all duration-300 ${
                  isActive
                    ? 'border-[#9B2C2C]/65 shadow-[0_28px_80px_rgba(0,0,0,0.75),0_0_40px_rgba(155,44,44,0.14)]'
                    : 'border-white/[0.06] hover:border-[#9B2C2C]/45'
                }`}
              >
                {/* 16:9 Artwork Header */}
                <ProjectArtwork art={project.art} index={project.index} />

                {/* Card Body */}
                <div className="p-6 sm:p-7">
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
                    <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#A39E99] transition-all group-hover:border-[#B23A3A] group-hover:bg-[#9B2C2C] group-hover:text-[#F5F3F0]">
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

      {/* Case Study Modal */}
      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
