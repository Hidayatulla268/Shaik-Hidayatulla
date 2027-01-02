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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F172A]/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-lg border border-[#334155] bg-[#1E293B] shadow-2xl"
      >
        <div className="relative border-b border-[#334155]">
          <ProjectArtwork art={project.art} index={project.index} modal />
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded border border-[#334155] bg-[#0F172A]/90 text-[#FFFFFF] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 z-20">
            <span className="font-kicker text-[10.5px]">
              {project.badge} · {project.year}
            </span>
            <h3
              id="case-study-title"
              className="font-editorial mt-1 text-3xl font-bold text-[#FFFFFF]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-7 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#334155] pb-4">
            <p className="text-[15px] font-medium text-[#FFFFFF]">{project.subtitle}</p>
            <span className="font-kicker text-[10.5px]">{project.role}</span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded border border-[#334155] bg-[#0F172A] p-5">
              <h4 className="font-kicker mb-2 text-[10.5px]">Problem</h4>
              <p className="text-[14px] leading-[1.65] text-[#CBD5E1]">{project.problem}</p>
            </div>
            <div className="rounded border border-[rgba(212,175,55,0.35)] bg-[#0F172A] p-5">
              <h4 className="font-kicker mb-2 text-[10.5px]">Solution</h4>
              <p className="text-[14px] leading-[1.65] text-[#CBD5E1]">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="font-kicker mb-3 text-[10.5px]">Key Highlights</h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#FFFFFF]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#334155] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded bg-[#D4AF37] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#B8962E]"
              >
                Live Deployment <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border border-[#334155] bg-[#0F172A] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:border-[#D4AF37]/60"
            >
              <Github className="h-4 w-4" /> Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
