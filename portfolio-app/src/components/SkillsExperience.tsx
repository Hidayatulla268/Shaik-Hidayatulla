import { ArrowUpRight, FileText } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/projects';

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#090606] py-20 md:py-28">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#C2453F]">
              Technical Stack
            </p>
            <h2 className="font-grotesk text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#F4EFEA]">
              Core{' '}
              <span className="font-accent text-[clamp(2.6rem,5vw,4.2rem)] font-normal text-[#C2453F]">
                Capabilities
              </span>
            </h2>
          </div>

          <a
            href="resume.html"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-[#F4EFEA] transition-colors hover:border-[#C2453F]/60 hover:text-[#C2453F]"
          >
            <FileText className="h-4 w-4 text-[#C2453F]" />
            View Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Open 4-Column Typographic Grid (No nested heavy boxes!) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain) => (
            <div key={domain.title} className="border-t border-[#9E2A2B]/55 pt-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C2453F]">
                {domain.caption}
              </p>
              <h3 className="mt-1.5 font-grotesk text-lg font-semibold text-[#F4EFEA]">
                {domain.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#9F9590]">
                {domain.items.map((item) => (
                  <li key={item} className="border-b border-white/[0.04] pb-1.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
