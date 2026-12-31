import { useEffect } from 'react';
import { X, ArrowUpRight, Github, Check } from 'lucide-react';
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

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060506]/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-sm border border-[#9B2C2C]/40 bg-[#0E0C0D]"
      >
        <div className="relative">
          <ProjectArtwork art={project.art} index={project.index} />
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#060506]/85 text-[#F5F0E8] transition-colors hover:border-[#C44841] hover:bg-[#9B2C2C]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 z-20">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C44841]">
              {project.badge} · {project.year}
            </span>
            <h3
              id="case-study-title"
              className="font-editorial text-4xl font-medium italic text-[#F5F0E8]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
            <p className="font-editorial text-lg italic text-[#F5F0E8]/90">{project.subtitle}</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C44841]">
              {project.role}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C44841]">
                Problem
              </h4>
              <p className="text-sm leading-relaxed text-[#9E968F]">{project.problem}</p>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#C44841]">
                Solution
              </h4>
              <p className="text-sm leading-relaxed text-[#9E968F]">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6C6560]">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#F5F0E8]/90">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C44841]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="font-mono text-[11px] text-[#9E968F]">
            <span className="mr-2 uppercase tracking-[0.12em] text-[#6C6560]">Stack:</span>
            {project.stack.join(' · ')}
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#9B2C2C] px-6 py-2.5 text-sm font-medium text-[#F5F0E8] transition-colors hover:bg-[#B23A3A]"
              >
                Live Deployment <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm text-[#F5F0E8] transition-colors hover:border-[#C44841]"
            >
              <Github className="h-4 w-4" /> Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
