import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.45, 0.9, 0.6, 1.0, 0.72];

// Delicate golden bokeh motes positioned to continue the video's golden dust seamlessly across the Hero
const GOLD_MOTES = [
  { left: '8%',  top: '76%', size: 3, dur: '9s',  delay: '0s' },
  { left: '16%', top: '30%', size: 2.5, dur: '11s', delay: '1.8s' },
  { left: '24%', top: '62%', size: 4, dur: '10s', delay: '0.6s' },
  { left: '33%', top: '20%', size: 2, dur: '12s', delay: '3.2s' },
  { left: '38%', top: '82%', size: 3.5, dur: '8.5s', delay: '2.1s' },
  { left: '44%', top: '48%', size: 3, dur: '10.5s', delay: '1.1s' },
  { left: '49%', top: '70%', size: 5, dur: '13s', delay: '0.4s' },
  { left: '53%', top: '26%', size: 2.5, dur: '9.5s', delay: '2.7s' },
  { left: '58%', top: '56%', size: 3.5, dur: '11.5s', delay: '1.4s' },
  { left: '63%', top: '84%', size: 4, dur: '10s', delay: '3.5s' },
  { left: '72%', top: '18%', size: 2.5, dur: '12.5s', delay: '0.9s' },
  { left: '84%', top: '68%', size: 4.5, dur: '9.2s', delay: '2.3s' },
  { left: '92%', top: '36%', size: 3, dur: '11.2s', delay: '1.6s' },
  { left: '12%', top: '52%', size: 2, dur: '13.5s', delay: '4.1s' },
];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla, a Full-Stack and Applied AI Engineer from Andhra Pradesh, India. I build practical, scalable systems across emergency response, cyber forensics, explainable machine learning, real-time web applications, and Android. Explore my selected work below.";

function pickSmoothMaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const malePatterns = [
    /google uk english male/i,
    /microsoft (prabhat|ravi|andrew|brian|guy|ryan|william|eric|christopher).*online|natural/i,
    /prabhat|rishi|ravi/i,
    /(daniel|oliver|arthur|aaron|nathan|alex|tom|thomas|liam|james|ryan|brian|andrew|guy)/i,
    /microsoft (david|mark|george|richard)/i,
    /male/i,
  ];
  const femaleExclude =
    /female|zira|hazel|susan|aria|jenny|michelle|samantha|victoria|karen|moira|tessa|neerja|heera|kalpana|veena|lekha|fiona|serena|martha/i;

  for (const pat of malePatterns) {
    const match = voices.find((v) => /^en/i.test(v.lang) && pat.test(v.name) && !femaleExclude.test(v.name));
    if (match) return match;
  }

  return (
    voices.find((v) => /en-IN/i.test(v.lang) && !femaleExclude.test(v.name)) ||
    voices.find((v) => /^en/i.test(v.lang) && !femaleExclude.test(v.name)) ||
    voices.find((v) => /^en/i.test(v.lang))
  );
}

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
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      const onVoices = () => window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
        window.speechSynthesis.cancel();
      };
    }
    return undefined;
  }, []);

  const toggleIntro = () => {
    if (!('speechSynthesis' in window)) {
      setIsPlaying((prev) => !prev);
      if (!isPlaying) setReplayTrigger((n) => n + 1);
      return;
    }
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(INTRO_SCRIPT);
    utterance.rate = 1.1;
    utterance.pitch = 0.88;
    utterance.volume = 0.94;
    const chosen = pickSmoothMaleVoice(window.speechSynthesis.getVoices());
    if (chosen) utterance.voice = chosen;
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    setIsPlaying(true);
    setReplayTrigger((n) => n + 1);
    window.speechSynthesis.speak(utterance);
  };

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

        {/* SEAMLESS FULL-BLEED INTRO VIDEO (Desktop Right — zero box, zero border, melts into #0F172A) */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block">
          <PresenterMedia
            media={HERO_PRESENTER_MEDIA}
            state={isPlaying ? 'active' : 'idle'}
            alt="Shaik Hidayatulla studio intro"
            fitClass="object-cover"
            objectPositionClass="object-top"
            playOncePauseMs={120_000}
            replayTrigger={replayTrigger}
          />
          {/* Left-edge feathered blend straight into #0F172A text area */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #0F172A 0%, rgba(15,23,42,0.92) 14%, rgba(15,23,42,0.42) 38%, rgba(15,23,42,0.06) 68%, rgba(15,23,42,0.72) 100%)',
            }}
          />
          {/* Top & bottom seamless fades */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #0F172A 2%, rgba(15,23,42,0.40) 20%, transparent 45%, rgba(15,23,42,0.52) 100%)',
            }}
          />
        </div>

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
        <div aria-hidden="true" className="pointer-events-none absolute right-8 top-8 hidden h-12 w-12 border-r border-t border-[rgba(212,175,55,0.28)] lg:block" />

        {/* FOREGROUND CONTENT — Sits inside the exact same living canvas */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-14 md:px-14 lg:py-24">
          {/* Mobile seamless video stage (zero box/border) */}
          <div className="relative mx-auto mb-8 aspect-[4/5] w-full max-w-[340px] lg:hidden">
            <PresenterMedia
              media={HERO_PRESENTER_MEDIA}
              state={isPlaying ? 'active' : 'idle'}
              alt="Shaik Hidayatulla studio intro"
              fitClass="object-cover"
              objectPositionClass="object-top"
              playOncePauseMs={120_000}
              replayTrigger={replayTrigger}
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 76% at 50% 42%, transparent 36%, #0F172A 96%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
              style={{
                background: 'linear-gradient(to top, #0F172A 6%, transparent 100%)',
              }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-[650px]"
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

            <h1 className="font-editorial text-[clamp(2.8rem,5.4vw,4.7rem)] font-bold leading-[1.06] text-[#FFFFFF]">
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

            {/* Primary CTA + Outlined Ghost Button + Whisper-Subtle Voice Intro Toggle */}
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

              <button
                type="button"
                onClick={toggleIntro}
                className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-3 transition-all duration-300 ${
                  isPlaying
                    ? 'border-[#D4AF37]/60 bg-[#1E293B]/80'
                    : 'border-[#334155] bg-[#0F172A]/60 hover:border-[#D4AF37]/45'
                }`}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D4AF37] text-[#0F172A] transition-colors group-hover:bg-[#B8962E]">
                  {isPlaying ? (
                    <Square className="h-2 w-2 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-2 w-2 fill-current" />
                  )}
                </span>
                <span className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF]">
                  {isPlaying ? 'Stop' : 'Play Intro'}
                </span>
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className={`wave-bar w-[1.5px] rounded-full bg-[#D4AF37] ${
                        isPlaying ? 'playing opacity-100' : 'opacity-65'
                      }`}
                      style={{
                        height: `${Math.round(h * 12)}px`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </span>
              </button>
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
