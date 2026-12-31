import { ArrowUpRight, FileText } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/projects';

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#0B0B0D] py-20 md:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#242429] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-code mb-3 text-[12px] text-[#B8292F]">// Technical Stack</p>
            <h2 className="font-heading text-[clamp(2.1rem,4.2vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7]">
              Core Capabilities
            </h2>
          </div>

          <a
            href="resume.html"
            className="font-heading inline-flex w-fit items-center gap-2 rounded bg-[#B8292F] px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] transition-colors hover:bg-[#961E23]"
          >
            <FileText className="h-4 w-4" />
            Executive Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 4-Column Sharp Bento Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.title}
              className="flex flex-col rounded-lg border border-[#242429] bg-[#141418] p-6 transition-colors hover:border-[#B8292F]"
            >
              <span className="font-code text-[12px] text-[#B8292F]">{domain.caption}</span>
              <h3 className="font-heading mt-2 text-lg font-semibold text-[#F5F5F7]">
                {domain.title}
              </h3>
              <div className="mt-3 h-[2px] w-10 bg-[#B8292F]" />
              <div className="mt-5 flex flex-wrap gap-1.5">
                {domain.items.map((item) => (
                  <span
                    key={item}
                    className="font-code rounded border border-[#242429] bg-[#0B0B0D] px-2.5 py-1 text-[12px] text-[#8E8E93]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
