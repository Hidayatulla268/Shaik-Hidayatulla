import { motion } from 'framer-motion';
import { ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCE_TIMELINE, SKILL_DOMAINS } from '../data/projects';

export function AboutExpertiseSection() {
  return (
    <section
      id="about"
      className="relative border-t border-[#334155] bg-[#0F172A] py-24 md:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 md:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT — Concise Executive Bio + Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <p className="font-kicker mb-3 text-[12px]">About</p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.1rem)] font-bold leading-[1.08] text-[#FFFFFF]">
              Crafted for{' '}
              <span className="font-editorial-italic text-[#D4AF37]">Reliability</span> &amp; Impact.
            </h2>

            <p className="mt-5 text-[15.5px] leading-[1.65] text-[#CBD5E1]">
              I’m <span className="font-medium text-[#FFFFFF]">Shaik Hidayatulla</span>, a Computer Science engineer at <span className="font-medium text-[#FFFFFF]">VVITU</span> (Andhra Pradesh, India). I partner with ambitious problem statements to build full-stack web platforms, applied AI engines, and native Android tools that remain clean under real-world load.
            </p>

            <a
              href="resume.html"
              className="mt-7 inline-flex items-center gap-2 rounded border border-[#334155] bg-[#1E293B] px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <FileText className="h-4 w-4 text-[#D4AF37]" />
              Executive Resume
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* Concise Career / Milestone Timeline */}
            <ol className="mt-10 divide-y divide-[#334155] border-y border-[#334155]">
              {EXPERIENCE_TIMELINE.map((item, i) => (
                <li key={i} className="py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-editorial text-[17px] font-semibold text-[#FFFFFF]">
                      {item.title}
                    </h3>
                    <span className="font-kicker shrink-0 text-[10px]">{item.period}</span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-[1.65] text-[#CBD5E1]">{item.desc}</p>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* RIGHT — Structured, Scannable Core Capability Pillars */}
          <motion.div
            id="expertise"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="scroll-mt-24 lg:col-span-7"
          >
            <p className="font-kicker mb-3 text-[12px]">Core Capabilities</p>
            <h2 className="font-editorial mb-8 text-[clamp(2.1rem,3.8vw,3.1rem)] font-bold leading-[1.08] text-[#FFFFFF]">
              Technical <span className="font-editorial-italic text-[#D4AF37]">Expertise</span>
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {SKILL_DOMAINS.map((domain) => (
                <div
                  key={domain.title}
                  className="flex flex-col rounded-lg border border-[#334155] bg-[#1E293B] p-6 transition-colors duration-300 hover:border-[rgba(212,175,55,0.4)]"
                >
                  <span className="font-kicker text-[11px]">{domain.caption}</span>
                  <h3 className="font-editorial mt-2 text-[22px] font-bold text-[#FFFFFF]">
                    {domain.title}
                  </h3>
                  <div className="my-3.5 h-[1px] w-10 bg-[#D4AF37]" />
                  <div className="flex flex-wrap gap-2">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
