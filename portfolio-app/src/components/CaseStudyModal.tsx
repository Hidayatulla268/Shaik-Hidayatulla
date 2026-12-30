import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, CheckCircle2 } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface Props {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070709]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-2xl border border-[#9B2C2C]/35 bg-[#111115] shadow-[0_40px_120px_rgba(0,0,0,0.88)]"
          >
            {/* Top Header Art */}
            <div className="relative">
              <ProjectArtwork art={project.art} index={project.index} />
              <button
                type="button"
                aria-label="Close case study"
                onClick={onClose}
                className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#070709]/80 text-[#F5F3F0] backdrop-blur-md transition-colors hover:border-[#B23A3A] hover:bg-[#9B2C2C]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 z-20 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                    {project.badge} · {project.year}
                  </span>
                  <h3
                    id="case-study-title"
                    className="font-display text-2xl font-extrabold tracking-tight text-[#F5F3F0] sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                <div>
                  <p className="text-sm font-medium text-[#F5F3F0]">{project.subtitle}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A39E99]">
                    Role: <span className="text-[#F5F3F0]">{project.role}</span>
                  </p>
                </div>
                <span className="rounded-md border border-[#9B2C2C]/40 bg-[#9B2C2C]/14 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F5F3F0]">
                  {project.impactHeadline}
                </span>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.06] bg-[#0B0B0E] p-5">
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                    01 · Problem
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A39E99]">{project.problem}</p>
                </div>
                <div className="rounded-xl border border-[#9B2C2C]/25 bg-[#0B0B0E] p-5">
                  <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                    02 · Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A39E99]">{project.solution}</p>
                </div>
              </div>

              {/* Highlights */}
              <div>
                <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A39E99]">
                  03 · Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#F5F3F0]/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B23A3A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A39E99]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#F5F3F0]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#9B2C2C] px-5 py-2.5 text-sm font-semibold text-[#F5F3F0] transition-all hover:bg-[#B23A3A] hover:shadow-[0_0_26px_rgba(178,58,58,0.45)]"
                  >
                    Live Deployment
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F5F3F0] transition-all hover:border-[#9B2C2C] hover:bg-[#9B2C2C]/15"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
