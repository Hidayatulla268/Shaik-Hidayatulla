import { type CSSProperties, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { sampleHeroLight } from '../data/heroLightCurve';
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

// Initial ambient values match the resting smiling poster frame so first paint has zero jump
const INITIAL_LIGHT_VARS = {
  '--ray-o': '0.52',
  '--arc-o': '0.28',
  '--left-o': '0.18',
  '--right-o': '0.14',
  '--bokeh-o': '0.58',
  '--wash-o': '0.22',
  '--arc-shift': '0px',
  '--headline-glow': '0.18',
} as CSSProperties;

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Writes measured video light intensities straight to GPU CSS variables (zero React re-renders!)
  const handleLightSync = useCallback((timeSec: number, isResting: boolean) => {
    const el = stageRef.current;
    if (!el) return;

    const s = isResting ? sampleHeroLight(7.8) : sampleHeroLight(timeSec);

    // Exaggerate slightly within tasteful executive bounds so the spill feels genuinely linked to the video
    const rayOpacity = 0.28 + s.top * 0.62 + s.warm * 0.22;
    const arcOpacity = 0.14 + s.arc * 0.78;
    const leftSpill = 0.1 + s.left * 0.72 + s.arc * 0.18;
    const rightSpill = 0.08 + s.right * 0.72 + s.warm * 0.15;
    const bokehOpacity = 0.36 + s.bokeh * 0.64;
    const washOpacity = 0.1 + s.warm * 0.62 + s.arc * 0.16;
    const arcShiftPx = (s.right - s.left) * 44;
    const headlineGlow = 0.1 + s.arc * 0.42 + s.left * 0.28;

    el.style.setProperty('--ray-o', rayOpacity.toFixed(3));
    el.style.setProperty('--arc-o', arcOpacity.toFixed(3));
    el.style.setProperty('--left-o', leftSpill.toFixed(3));
    el.style.setProperty('--right-o', rightSpill.toFixed(3));
    el.style.setProperty('--bokeh-o', bokehOpacity.toFixed(3));
    el.style.setProperty('--wash-o', washOpacity.toFixed(3));
    el.style.setProperty('--arc-shift', `${arcShiftPx.toFixed(1)}px`);
    el.style.setProperty('--headline-glow', headlineGlow.toFixed(3));
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden bg-[#0F172A] pt-20">
      {/* FULL-BLEED ATMOSPHERIC STAGE — Lighting spills dynamically across the entire Hero in lockstep with the video */}
      <div
        ref={stageRef}
        style={INITIAL_LIGHT_VARS}
        className="relative flex min-h-[calc(100vh-5rem)] w-full items-center overflow-hidden"
      >
        {/* Matching deep slate-teal ambient studio pocket behind right side so the video's backdrop dissolves into #0F172A */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 78% at 74% 52%, rgba(24,42,46,0.72) 0%, rgba(15,23,42,0.18) 58%, transparent 82%)',
          }}
        />

        {/* Video-synced overall warm Champagne ambience washing subtly over the #0F172A canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 'var(--wash-o)',
            background:
              'radial-gradient(ellipse 75% 65% at 68% 34%, rgba(212,175,55,0.16) 0%, rgba(196,158,64,0.06) 44%, transparent 76%)',
            willChange: 'opacity',
          }}
        />

        {/* Video-synced Champagne Gold volumetric sunrays fanning from top-right straight across the Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 'var(--ray-o)',
            background:
              'conic-gradient(from 198deg at 74% -10%, transparent 0deg, rgba(235,198,92,0.17) 10deg, transparent 22deg, rgba(212,175,55,0.14) 34deg, transparent 46deg, rgba(235,198,92,0.12) 58deg, transparent 70deg, rgba(212,175,55,0.09) 82deg, transparent 96deg)',
            willChange: 'opacity',
          }}
        />

        {/* Video-synced sweeping curved golden halo extending past the video frame across the webpage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 'var(--arc-o)',
            transform: 'translate3d(var(--arc-shift), 0, 0)',
            background:
              'radial-gradient(ellipse 64% 24% at 68% 39%, rgba(243,210,115,0.22) 0%, rgba(212,175,55,0.09) 46%, transparent 74%)',
            willChange: 'opacity, transform',
          }}
        />

        {/* Left-edge spilled glow reaching over behind the headline when the video's left rim flares */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 'var(--left-o)',
            background:
              'radial-gradient(ellipse 46% 52% at 32% 46%, rgba(232,192,84,0.17) 0%, rgba(212,175,55,0.05) 52%, transparent 78%)',
            willChange: 'opacity',
          }}
        />

        {/* Right-edge spilled glow radiating outward when the video's right rim flares */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: 'var(--right-o)',
            background:
              'radial-gradient(ellipse 32% 54% at 95% 44%, rgba(235,198,92,0.20) 0%, transparent 72%)',
            willChange: 'opacity',
          }}
        />

        {/* Lightweight floating golden dust motes whose brightness swells synchronously with the video's bokeh burst */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ opacity: 'var(--bokeh-o)', willChange: 'opacity' }}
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
                background: i % 2 === 0 ? '#D4AF37' : '#F3E3A8',
                boxShadow: '0 0 10px rgba(235,198,92,0.68)',
                animationDuration: m.dur,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>

        {/* Subtle golden hairline corner ornament matching editorial prestige */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-8 hidden h-12 w-12 border-r border-t border-[rgba(212,175,55,0.32)] lg:block"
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
              <span
                className="font-editorial-italic text-[#D4AF37]"
                style={{
                  textShadow:
                    '0 0 28px rgba(235, 198, 92, var(--headline-glow))',
                }}
              >
                Digital Experiences
              </span>{' '}
              with{' '}
              <span className="font-editorial-italic text-[#FFFFFF]">
                Precision.
              </span>
            </h1>

            {/* Matching delicate gold ornament rule glowing with the video */}
            <div aria-hidden="true" className="mt-6 flex items-center gap-2.5">
              <span
                className="h-[1px] w-20 bg-gradient-to-r from-[#F3D273] via-[#D4AF37] to-transparent"
                style={{ opacity: 'var(--ray-o)' }}
              />
              <span
                className="h-1.5 w-1.5 rotate-45 border border-[#F3D273]"
                style={{
                  opacity: 'var(--ray-o)',
                  boxShadow: '0 0 10px rgba(235,198,92,0.65)',
                }}
              />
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

          {/* RIGHT — Un-zoomed 9:16 Full-Frame Seamless Video synced to page lighting */}
          <div className="order-1 relative mx-auto aspect-[9/16] w-full max-w-[300px] shrink-0 sm:max-w-[330px] lg:order-2 lg:mx-0 lg:h-[calc(100vh-6rem)] lg:min-h-[540px] lg:max-h-[780px] lg:w-auto lg:max-w-none">
            {/* Soft back-glow halo peeking around the video edges in exact sync with the video's arc flare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-6"
              style={{
                opacity: 'var(--arc-o)',
                background:
                  'radial-gradient(ellipse 68% 58% at 50% 38%, rgba(235,198,92,0.22) 0%, rgba(212,175,55,0.08) 48%, transparent 76%)',
                willChange: 'opacity',
              }}
            />

            <PresenterMedia
              media={HERO_PRESENTER_MEDIA}
              state="idle"
              alt="Shaik Hidayatulla studio intro"
              fitClass="object-contain"
              objectPositionClass="object-center"
              playOncePauseMs={120_000}
              onTimeSync={handleLightSync}
            />

            {/* Feather horizontal outer edges straight into the ambient page stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.42) 8%, transparent 22%, transparent 78%, rgba(15,23,42,0.42) 92%, rgba(15,23,42,0.92) 100%)',
              }}
            />
            {/* Feather top & bottom outer edges so rays emerge naturally into the hero sky */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.34) 7%, transparent 18%, transparent 82%, rgba(15,23,42,0.48) 92%, #0F172A 100%)',
              }}
            />
            {/* Subtle additive warm light-veil across the feathered edges so the video's glow visibly crosses the boundary */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                opacity: 'var(--arc-o)',
                mixBlendMode: 'screen',
                background:
                  'linear-gradient(90deg, rgba(235,198,92,0.16) 0%, transparent 18%, transparent 82%, rgba(235,198,92,0.16) 100%)',
                willChange: 'opacity',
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
