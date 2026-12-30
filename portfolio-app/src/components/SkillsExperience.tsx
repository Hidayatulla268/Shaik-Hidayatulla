import { motion } from 'framer-motion';
import { FileText, ArrowUpRight, Cpu, Code2, Smartphone, Database } from 'lucide-react';
import { EXPERIENCE_TIMELINE, SKILL_DOMAINS } from '../data/projects';

const ICONS = [Cpu, Code2, Smartphone, Database];

export function SkillsExperience() {
  return (
    <section id="skills" className="relative bg-[#070709] py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="mb-14 h-px w-full bg-gradient-to-r from-transparent via-[#9B2C2C]/40 to-transparent" />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-gradient-to-r from-[#B23A3A] to-transparent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B23A3A]">
                Capabilities &amp; Journey
              </span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-[#F5F3F0]">
              Skills &amp;{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(120deg, #F5F3F0 0%, #D1524C 55%, #9B2C2C 100%)',
                }}
              >
                Experience
              </span>
            </h2>
          </div>

          <a
            href="resume.html"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#9B2C2C]/50 bg-[#9B2C2C]/14 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F3F0] transition-all hover:bg-[#9B2C2C] hover:shadow-[0_0_26px_rgba(155,44,44,0.45)]"
          >
            <FileText className="h-4 w-4" />
            Open Executive Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 2-Column Split: Skills Matrix + Timeline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Skills Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {SKILL_DOMAINS.map((domain, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <motion.div
                  key={domain.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-white/[0.06] bg-[#111115] p-6 transition-colors hover:border-[#9B2C2C]/45"
                >
                  <div className="mb-4 flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#9B2C2C]/40 bg-[#9B2C2C]/14 text-[#B23A3A]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#F5F3F0]">
                        {domain.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E6A66]">
                        {domain.caption}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {domain.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-[#A39E99] transition-colors hover:border-[#9B2C2C]/45 hover:text-[#F5F3F0]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#9B2C2C]/25 bg-[#111115] p-7 lg:col-span-5"
          >
            <h3 className="mb-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#B23A3A]">
              Engineering Timeline
            </h3>
            <ol className="relative space-y-6 border-l border-[#9B2C2C]/35 pl-6">
              {EXPERIENCE_TIMELINE.map((item, i) => (
                <li key={i} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#B23A3A] bg-[#070709] shadow-[0_0_10px_rgba(178,58,58,0.6)]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B23A3A]">
                    {item.period}
                  </span>
                  <h4 className="mt-0.5 font-display text-base font-bold text-[#F5F3F0]">
                    {item.title}
                  </h4>
                  <p className="font-mono text-[10px] text-[#6E6A66]">{item.org}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A39E99]">{item.desc}</p>
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
