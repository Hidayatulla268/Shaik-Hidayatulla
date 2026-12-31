import { ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCE_TIMELINE, SKILL_DOMAINS } from '../data/projects';

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#060506] py-24 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C44841]">
              Capabilities &amp; Journey
            </p>
            <h2 className="font-editorial text-[clamp(2.6rem,5.2vw,4.3rem)] font-medium leading-[0.96] tracking-[-0.02em] text-[#F5F0E8]">
              Skills &amp; <span className="italic text-[#C44841]">Experience</span>
            </h2>
          </div>

          <a
            href="resume.html"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9B2C2C]/60 px-6 py-2.5 font-editorial text-lg italic text-[#F5F0E8] transition-colors duration-300 hover:bg-[#9B2C2C]/22"
          >
            <FileText className="h-4 w-4 text-[#C44841]" />
            Executive Resume
            <ArrowUpRight className="h-4 w-4 text-[#C44841]" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Swiss-Editorial Hairline Skill Columns */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {SKILL_DOMAINS.map((domain) => (
              <div key={domain.title} className="border-t border-white/[0.12] pt-5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C44841]">
                  {domain.caption}
                </p>
                <h3 className="mt-1 font-editorial text-2xl font-medium italic text-[#F5F0E8]">
                  {domain.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.9] text-[#9E968F]">
                  {domain.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>

          {/* Minimal Hairline Timeline */}
          <div className="border-t border-[#9B2C2C]/55 pt-5 lg:col-span-5">
            <p className="mb-6 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#C44841]">
              Engineering Timeline
            </p>
            <ol className="divide-y divide-white/[0.06]">
              {EXPERIENCE_TIMELINE.map((item, i) => (
                <li key={i} className="py-4 first:pt-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-editorial text-xl font-medium italic text-[#F5F0E8]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#C44841]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#6C6560]">
                    {item.org}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9E968F]">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
