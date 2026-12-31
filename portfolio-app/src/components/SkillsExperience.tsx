import { ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCE_TIMELINE, SKILL_DOMAINS } from '../data/projects';

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#08080A] py-24 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-14 h-px w-full bg-white/[0.08]" />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C94942]">
              Stack &amp; Background
            </p>
            <h2 className="font-grotesk text-[clamp(2.3rem,4.5vw,3.7rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#F4F1EC]">
              Technical{' '}
              <span className="font-accent text-[clamp(2.7rem,5vw,4.2rem)] font-normal text-[#C94942]">
                Capabilities
              </span>
            </h2>
          </div>

          <a
            href="resume.html"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#A32C2C]/60 bg-[#0F0E10] px-5 py-2.5 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors hover:bg-[#A32C2C]"
          >
            <FileText className="h-4 w-4 text-[#C94942]" />
            Executive Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 2x2 Bento Skills Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SKILL_DOMAINS.map((domain) => (
              <div
                key={domain.title}
                className="rounded-lg border border-white/[0.08] bg-[#0F0E10] p-6 transition-colors hover:border-[#A32C2C]/50"
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#C94942]">
                  {domain.caption}
                </p>
                <h3 className="mt-1 font-grotesk text-lg font-bold text-[#F4F1EC]">
                  {domain.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {domain.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/[0.08] bg-[#141214] px-2.5 py-1 font-mono text-[10.5px] text-[#9D9690]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Crisp Experience Timeline Card */}
          <div className="rounded-lg border border-white/[0.08] bg-[#0F0E10] p-6 lg:col-span-5">
            <p className="mb-5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#C94942]">
              Engineering Timeline
            </p>
            <ol className="divide-y divide-white/[0.06]">
              {EXPERIENCE_TIMELINE.map((item, i) => (
                <li key={i} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-grotesk text-sm font-semibold text-[#F4F1EC]">
                      {item.title}
                    </h4>
                    <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#C94942]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[9.5px] text-[#68625E]">{item.org}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9D9690]">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
