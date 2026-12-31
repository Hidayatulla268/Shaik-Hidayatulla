import { ArrowUpRight, FileText } from 'lucide-react';
import { SKILL_DOMAINS } from '../data/projects';

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#0F172A] py-20 md:py-24">
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#334155] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-kicker mb-3 text-[11px]">Technical Stack</p>
            <h2 className="font-editorial text-[clamp(2.2rem,4.2vw,3.4rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Core <span className="font-editorial-italic text-[#D4AF37]">Capabilities</span>
            </h2>
          </div>

          <a
            href="resume.html"
            className="inline-flex w-fit items-center gap-2 rounded bg-[#D4AF37] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors hover:bg-[#B8962E]"
          >
            <FileText className="h-4 w-4" />
            Executive Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 4-Column Slate Navy Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.title}
              className="flex flex-col rounded-lg border border-[#334155] bg-[#1E293B] p-6 transition-all duration-300 hover:border-[rgba(212,175,55,0.45)]"
            >
              <span className="font-kicker text-[10px]">{domain.caption}</span>
              <h3 className="font-editorial mt-2 text-[20px] font-bold text-[#FFFFFF]">
                {domain.title}
              </h3>
              <div className="mt-3 h-[1px] w-10 bg-[#D4AF37]" />
              <div className="mt-5 flex flex-wrap gap-2">
                {domain.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-[#334155] bg-[#0F172A] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#CBD5E1]"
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
