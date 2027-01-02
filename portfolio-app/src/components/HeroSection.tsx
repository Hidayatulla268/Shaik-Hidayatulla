import { type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

// Subtle floating golden dust motes for calm executive depth
const GOLD_MOTES = [
  { left: '6%',  top: '28%', size: 2.5, dur: '11s',   delay: '0s' },
  { left: '12%', top: '72%', size: 3,   dur: '12s',   delay: '1.8s' },
  { left: '22%', top: '18%', size: 2,   dur: '10.5s', delay: '0.7s' },
  { left: '34%', top: '62%', size: 3.5, dur: '13s',   delay: '2.4s' },
  { left: '46%', top: '26%', size: 2.5, dur: '11.5s', delay: '1.2s' },
  { left: '58%', top: '78%', size: 3,   dur: '10s',   delay: '3.1s' },
  { left: '70%', top: '22%', size: 2,   dur: '12.5s', delay: '0.9s' },
  { left: '82%', top: '66%', size: 3.5, dur: '11s',   delay: '2.0s' },
  { left: '91%', top: '34%', size: 2.5, dur: '13.5s', delay: '1.5s' },
];

const PROOF_METRICS = [
  {
    value: '07',
    label: 'Flagship Systems',
    detail: 'AI dispatch, forensics, ML, SaaS, FinTech, Android & ERP',
  },
  {
    value: '05+',
    label: 'Live Deployments',
    detail: 'Production web apps & installable Android builds',
  },
  {
    value: 'SIH 2026',
    label: 'National Tracks',
    detail: 'PS-26183 (MHA / I4C) & PS-26017 Predictive Analytics',
  },
];

// Hardware-accelerated true-alpha feathered masks so all 4 photo edges dissolve seamlessly into #0F172A
const HORIZONTAL_FEATHER_MASK: CSSProperties = {
  maskImage:
    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 6%, rgba(0,0,0,0.82) 15%, #000 24%, #000 76%, rgba(0,0,0,0.72) 86%, rgba(0,0,0,0.22) 94%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 6%, rgba(0,0,0,0.82) 15%, #000 24%, #000 76%, rgba(0,0,0,0.72) 86%, rgba(0,0,0,0.22) 94%, transparent 100%)',
};

const VERTICAL_FEATHER_MASK: CSSProperties = {
  maskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 5%, rgba(0,0,0,0.82) 13%, #000 20%, #000 80%, rgba(0,0,0,0.68) 89%, rgba(0,0,0,0.20) 95%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 5%, rgba(0,0,0,0.82) 13%, #000 20%, #000 80%, rgba(0,0,0,0.68) 89%, rgba(0,0,0,0.20) 95%, transparent 100%)',
};

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0F172A] pt-20">
      {/* FULL-BLEED DIMMED EXECUTIVE STAGE */}
      <div className="relative flex min-h-[calc(100vh-5rem)] w-full items-center overflow-hidden">
        {/* Matching deep midnight-blue ambient pocket behind the LEFT portrait so its backdrop melts cleanly into #0F172A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 80% at 24% 52%, rgba(8, 28, 68, 0.56) 0%, rgba(12, 24, 52, 0.28) 50%, rgba(15, 23, 42, 0) 80%)',
          }}
        />

        {/* Soft dimmed Champagne Gold glow echoing the photo's natural top-left rim light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 40% 52% at 6% 24%, rgba(212, 175, 55, 0.11) 0%, rgba(212, 175, 55, 0.03) 48%, transparent 76%)',
          }}
        />

        {/* Subtle top-left dimmed volumetric wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'conic-gradient(from 122deg at 14% -8%, transparent 0deg, rgba(212, 175, 55, 0.055) 14deg, transparent 30deg, rgba(212, 175, 55, 0.04) 48deg, transparent 66deg)',
          }}
        />

        {/* Quiet drifting golden dust motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
        >
          {GOLD_MOTES.map((m, i) => (
            <span
              key={i}
              className="gold-mote absolute rounded-full"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                background: i % 2 === 0 ? '#D4AF37' : '#E7D49A',
                boxShadow: '0 0 6px rgba(212,175,55,0.34)',
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>

        {/* Subtle golden hairline corner ornament matching editorial prestige */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-8 top-8 hidden h-12 w-12 border-l border-t border-[rgba(212,175,55,0.28)] lg:block"
        />

        {/* SPLIT LAYOUT — Blended Portrait on LEFT, Editorial Copy & CTAs on RIGHT */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-6 py-10 md:px-14 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14 lg:py-8">
          {/* LEFT — Crisp 3:4 Portrait dissolved seamlessly into the page */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="relative mx-auto aspect-[3/4] w-full max-w-[330px] shrink-0 sm:max-w-[380px] lg:mx-0 lg:h-[calc(100vh-7.5rem)] lg:min-h-[500px] lg:max-h-[700px] lg:w-auto lg:max-w-none"
          >
            {/* Wide soft golden rim back-glow continuing the portrait's shoulder light into the canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-24 -inset-y-16"
              style={{
                background:
                  'radial-gradient(ellipse 52% 48% at 20% 26%, rgba(212, 175, 55, 0.13) 0%, rgba(212, 175, 55, 0.03) 50%, transparent 74%)',
              }}
            />

            {/* Nested true-alpha feathered masks dissolve all 4 borders seamlessly */}
            <div className="h-full w-full" style={HORIZONTAL_FEATHER_MASK}>
              <div
                className="h-full w-full"
                style={{
                  ...VERTICAL_FEATHER_MASK,
                  filter: 'brightness(0.91) contrast(1.04)',
                }}
              >
                <img
                  src="assets/hero-portrait.jpg"
                  alt="Shaik Hidayatulla — Full-Stack and Applied AI Engineer"
                  className="h-full w-full object-contain object-center"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Editorial Headline, Bio & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
            className="max-w-[650px] lg:justify-self-start lg:py-8"
          >
            {/* Status Pill + Gold Hairline Kicker */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="h-[1px] w-8 bg-[#D4AF37]" />
              <span className="font-kicker text-[12px]">
                Shaik Hidayatulla · Full-Stack &amp; AI Engineer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(212,175,55,0.3)] bg-[#1E293B]/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#D4AF37]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                Open to 2026
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.55rem,5vw,4.45rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Building Scalable{' '}
              <span className="font-editorial-italic text-[#D4AF37]">
                Digital Experiences
              </span>{' '}
              with{' '}
              <span className="font-editorial-italic text-[#FFFFFF]">
                Precision.
              </span>
            </h1>

            {/* Delicate gold ornament rule */}
            <div aria-hidden="true" className="mt-6 flex items-center gap-2.5">
              <span className="h-[1px] w-20 bg-gradient-to-r from-[#D4AF37] to-transparent opacity-70" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/75" />
            </div>

            <p className="mt-5 max-w-[540px] text-[16.5px] font-normal leading-[1.65] text-[#CBD5E1]">
              I architect production-grade AI platforms, real-time web applications, and native Android software that turn complex operational challenges into resilient, intuitive products. Every system is engineered end to end for clarity, speed, and real-world impact.
            </p>

            {/* Primary CTA + Outlined Ghost Button */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#works"
                className="inline-flex items-center gap-2 rounded bg-[#D4AF37] px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-[#0F172A] transition-colors duration-200 hover:bg-[#B8962E]"
              >
                View Selected Work
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-[#334155] bg-[#0F172A]/45 px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Proof & Metrics Strip — 3-column bar separated by 1px #334155 vertical dividers */}
      <div className="relative z-10 border-y border-[#334155] bg-[#1E293B]/70">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 divide-y divide-[#334155] px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-14">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="py-7 md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="font-editorial text-3xl font-bold text-[#D4AF37]">
                {metric.value}
              </div>
              <div className="font-kicker mt-1 text-[11px] text-[#FFFFFF]">
                {metric.label}
              </div>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[#CBD5E1]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
