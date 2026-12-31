import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { ARCHIVE_BUILDS, FLAGSHIP_PROJECTS, type ProjectItem } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';
import { CaseStudyModal } from './CaseStudyModal';

export function SelectedWorks() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const flagship = FLAGSHIP_PROJECTS[0];
  const secondary = FLAGSHIP_PROJECTS.slice(1);

  return (
    <section id="works" className="relative bg-[#0F172A] py-24 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-kicker mb-3 text-[12px]">Selected Work</p>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Curated Engineering{' '}
              <span className="font-editorial-italic text-[#D4AF37]">Portfolio</span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[15px] leading-[1.65] text-[#CBD5E1]">
            Systems engineered from architecture through deployment across emergency AI, forensics, explainable ML, live SaaS, FinTech, and native Android.
          </p>
        </motion.div>

        {/* Top Full-Width 2-Column Flagship Project Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onClick={() => setSelected(flagship)}
          className="group mb-7 grid cursor-pointer grid-cols-1 overflow-hidden rounded-lg border border-[#334155] bg-[#1E293B] transition-all duration-300 hover:border-[rgba(212,175,55,0.4)] hover:shadow-[0_24px_60px_rgba(15,23,42,0.6),0_0_28px_rgba(212,175,55,0.08)] lg:grid-cols-12"
        >
          <div className="overflow-hidden border-b border-[#334155] lg:col-span-6 lg:border-b-0 lg:border-r">
            <ProjectArtwork art={flagship.art} index={flagship.index} />
          </div>

          <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-kicker text-[12px]">{flagship.badge}</span>
                <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1]">
                  {flagship.year}
                </span>
              </div>

              <h3 className="font-editorial mt-3 text-3xl font-bold text-[#FFFFFF] transition-colors group-hover:text-[#D4AF37] md:text-4xl">
                {flagship.title}
              </h3>
              <p className="mt-1.5 text-[14.5px] font-medium text-[#FFFFFF]/85">
                {flagship.subtitle}
              </p>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#CBD5E1]">
                {flagship.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {flagship.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#334155] pt-5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(flagship)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#D4AF37] transition-colors hover:text-[#FFFFFF]"
              >
                Explore Case Study <ArrowUpRight className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-5">
                {flagship.liveUrl && (
                  <a
                    href={flagship.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:text-[#D4AF37]"
                  >
                    Live <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={flagship.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.12em] text-[#CBD5E1] transition-colors hover:text-[#FFFFFF]"
                >
                  <Github className="h-3.5 w-3.5" /> Source
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Bottom 3-Column Bento Grid (6 secondary projects = 2 symmetrical rows x 3 cols) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: 'easeOut' }}
              onClick={() => setSelected(project)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-[#334155] bg-[#1E293B] transition-all duration-300 hover:border-[rgba(212,175,55,0.4)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.55),0_0_24px_rgba(212,175,55,0.08)]"
            >
              <div className="overflow-hidden border-b border-[#334155]">
                <ProjectArtwork art={project.art} index={project.index} />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-kicker text-[11px]">{project.badge}</span>
                  <h3 className="font-editorial mt-2 text-[22px] font-bold leading-tight text-[#FFFFFF] transition-colors group-hover:text-[#D4AF37]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#CBD5E1]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#334155] pt-4">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#334155] bg-[#0F172A] px-2 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#D4AF37] group-hover:text-[#FFFFFF]">
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
                        >
                          Live
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#CBD5E1] transition-colors hover:text-[#D4AF37]"
                        aria-label={`${project.title} GitHub`}
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Archive Strip */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between border-b border-[#334155] pb-3.5">
            <h3 className="font-editorial text-2xl font-bold text-[#FFFFFF]">
              Additional <span className="font-editorial-italic text-[#D4AF37]">Archive</span>
            </h3>
            <span className="font-kicker text-[11px]">Notable Prototypes</span>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHIVE_BUILDS.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2 rounded-lg border border-[#334155] bg-[#1E293B] p-5 transition-colors hover:border-[rgba(212,175,55,0.4)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-editorial text-[17px] font-semibold text-[#FFFFFF] group-hover:text-[#D4AF37]">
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
