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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0B0D]/90 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-lg border border-[#242429] bg-[#141418]"
      >
        <div className="relative border-b border-[#242429]">
          <ProjectArtwork art={project.art} index={project.index} />
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded border border-[#242429] bg-[#0B0B0D]/90 text-[#F5F5F7] transition-colors hover:border-[#B8292F] hover:bg-[#B8292F]"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 z-20">
            <span className="font-code text-[12px] text-[#B8292F]">
              {project.badge} · {project.year}
            </span>
            <h3
              id="case-study-title"
              className="font-heading mt-1 text-3xl font-bold tracking-[-0.03em] text-[#F5F5F7]"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#242429] pb-4">
            <p className="font-body text-sm font-medium text-[#F5F5F7]">{project.subtitle}</p>
            <span className="font-code text-[12px] text-[#B8292F]">{project.role}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded border border-[#242429] bg-[#0B0B0D] p-4">
              <h4 className="font-code mb-2 text-[12px] text-[#B8292F]">Problem</h4>
              <p className="font-body text-sm leading-[1.6] text-[#8E8E93]">{project.problem}</p>
            </div>
            <div className="rounded border border-[#B8292F]/40 bg-[#0B0B0D] p-4">
              <h4 className="font-code mb-2 text-[12px] text-[#B8292F]">Solution</h4>
              <p className="font-body text-sm leading-[1.6] text-[#8E8E93]">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="font-code mb-3 text-[12px] text-[#8E8E93]">Key Highlights</h4>
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="font-body flex items-start gap-2.5 text-sm leading-[1.6] text-[#F5F5F7]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#B8292F]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-code rounded border border-[#242429] bg-[#0B0B0D] px-2.5 py-1 text-[12px] text-[#8E8E93]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#242429] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-heading inline-flex items-center gap-2 rounded bg-[#B8292F] px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:bg-[#961E23]"
              >
                Live Deployment <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading inline-flex items-center gap-2 rounded border border-[#242429] bg-[#0B0B0D] px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:border-[#B8292F]"
            >
              <Github className="h-4 w-4" /> Source Code
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
