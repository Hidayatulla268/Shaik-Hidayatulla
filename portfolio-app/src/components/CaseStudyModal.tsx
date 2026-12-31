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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#090606]/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-lg border border-[#A32C2C]/45 bg-[#0F0E10]"
      >
        <div className="relative">
          <ProjectArtwork art={project.art} index={project.index} />
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-md border border-white/20 bg-[#08080A]/85 text-[#F4F1EC] transition-colors hover:border-[#C94942] hover:bg-[#A32C2C]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 z-20">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C94942]">
              {project.badge} · {project.year}
            </span>
            <h3
              id="case-study-title"
              className="font-grotesk text-3xl font-bold tracking-tight text-[#F4F1EC]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/[0.08] pb-4">
            <p className="text-sm font-medium text-[#F4F1EC]">{project.subtitle}</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C94942]">
              {project.role}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/[0.06] bg-[#141214] p-4">
              <h4 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C94942]">
                Problem
              </h4>
              <p className="text-sm leading-relaxed text-[#9D9690]">{project.problem}</p>
            </div>
            <div className="rounded-lg border border-[#A32C2C]/30 bg-[#141214] p-4">
              <h4 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C94942]">
                Solution
              </h4>
              <p className="text-sm leading-relaxed text-[#9D9690]">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#68625E]">
              Key Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[#F4F1EC]/90">
                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#C94942]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/[0.08] bg-[#141214] px-2.5 py-1 font-mono text-[10.5px] text-[#9D9690]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A32C2C] px-5 py-2.5 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors hover:bg-[#B83939]"
              >
                Live Deployment <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] px-5 py-2.5 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors hover:border-[#C94942]"
            >
              <Github className="h-4 w-4" /> Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
