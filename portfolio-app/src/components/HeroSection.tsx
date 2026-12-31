import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

// Delicate golden bokeh motes positioned to continue the video's golden dust seamlessly across the Hero
const GOLD_MOTES = [
  { left: '8%',  top: '76%', size: 3,   dur: '9s',    delay: '0s' },
  { left: '16%', top: '30%', size: 2.5, dur: '11s',   delay: '1.8s' },
  { left: '24%', top: '62%', size: 4,   dur: '10s',   delay: '0.6s' },
  { left: '33%', top: '20%', size: 2,   dur: '12s',   delay: '3.2s' },
  { left: '38%', top: '82%', size: 3.5, dur: '8.5s',  delay: '2.1s' },
  { left: '44%', top: '48%', size: 3,   dur: '10.5s', delay: '1.1s' },
  { left: '49%', top: '70%', size: 5,   dur: '13s',   delay: '0.4s' },
  { left: '53%', top: '26%', size: 2.5, dur: '9.5s',  delay: '2.7s' },
  { left: '58%', top: '56%', size: 3.5, dur: '11.5s', delay: '1.4s' },
  { left: '63%', top: '84%', size: 4,   dur: '10s',   delay: '3.5s' },
  { left: '72%', top: '18%', size: 2.5, dur: '12.5s', delay: '0.9s' },
  { left: '84%', top: '68%', size: 4.5, dur: '9.2s',  delay: '2.3s' },
  { left: '92%', top: '36%', size: 3,   dur: '11.2s', delay: '1.6s' },
  { left: '12%', top: '52%', size: 2,   dur: '13.5s', delay: '4.1s' },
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

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0F172A] pt-20">
      {/* FULL-BLEED ATMOSPHERIC STAGE — Video rays & gold bokeh spill seamlessly across the Hero */}
      <div className="relative flex min-h-[calc(100vh-5rem)] w-full items-center overflow-hidden">
        {/* Subtle Champagne Gold volumetric sunrays extending from top-right across the #0F172A canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'conic-gradient(from 205deg at 76% -8%, transparent 0deg, rgba(212,175,55,0.09) 14deg, transparent 28deg, rgba(212,175,55,0.07) 40deg, transparent 54deg, rgba(212,175,55,0.06) 66deg, transparent 84deg)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 60% at 74% 38%, rgba(212,175,55,0.10) 0%, transparent 72%), radial-gradient(ellipse 40% 45% at 18% 45%, rgba(212,175,55,0.05) 0%, transparent 70%)',
          }}
        />

        {/* Lightweight floating golden dust motes unifying the page & video atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {GOLD_MOTES.map((m, i) => (
            <span
              key={i}
              className="gold-mote absolute rounded-full"
              style={{
                left: m.left,
                top: m.top,
                width: `${m.size}px`,
                height: `${m.size}px`,
                background: i % 2 === 0 ? '#D4AF37' : '#F3E3A8',
                boxShadow: '0 0 8px rgba(212,175,55,0.55)',
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>

        {/* Subtle golden hairline corner ornament matching editorial prestige */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-8 hidden h-12 w-12 border-r border-t border-[rgba(212,175,55,0.28)] lg:block"
        />

        {/* SINGLE-DECODER RESPONSIVE SPLIT — Zero zooming, exact 9:16 video framing on every screen */}
        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-6 py-10 md:px-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:py-6">
          {/* LEFT — Editorial Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="order-2 max-w-[630px] lg:order-1 lg:py-10"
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

            <h1 className="font-editorial text-[clamp(2.6rem,5.2vw,4.55rem)] font-bold leading-[1.06] text-[#FFFFFF]">
              Building Scalable{' '}
              <span className="font-editorial-italic text-[#D4AF37]">
                Digital Experiences
              </span>{' '}
              with{' '}
              <span className="font-editorial-italic text-[#FFFFFF]">
                Precision.
              </span>
            </h1>

            {/* Matching delicate gold ornament rule */}
            <div aria-hidden="true" className="mt-6 flex items-center gap-2.5">
              <span className="h-[1px] w-16 bg-gradient-to-r from-[#D4AF37] to-transparent" />
              <span className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/80" />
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
                className="inline-flex items-center gap-2 rounded border border-[#334155] bg-transparent px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Un-zoomed 9:16 Full-Frame Seamless Video (single instance for desktop & mobile) */}
          <div className="order-1 relative mx-auto aspect-[9/16] w-full max-w-[300px] shrink-0 sm:max-w-[330px] lg:order-2 lg:mx-0 lg:h-[calc(100vh-6rem)] lg:min-h-[540px] lg:max-h-[780px] lg:w-auto lg:max-w-none">
            <PresenterMedia
              media={HERO_PRESENTER_MEDIA}
              state="idle"
              alt="Shaik Hidayatulla studio intro"
              fitClass="object-contain"
              objectPositionClass="object-center"
              playOncePauseMs={120_000}
            />
            {/* Soft outer-edge horizontal blend into #0F172A — keeps the entire subject crisp & uncropped */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0F172A 0%, rgba(15,23,42,0.55) 6%, transparent 18%, transparent 82%, rgba(15,23,42,0.55) 94%, #0F172A 100%)',
              }}
            />
            {/* Soft outer-edge vertical blend into #0F172A */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, #0F172A 0%, rgba(15,23,42,0.45) 5%, transparent 14%, transparent 84%, rgba(15,23,42,0.55) 93%, #0F172A 100%)',
              }}
            />
          </div>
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
