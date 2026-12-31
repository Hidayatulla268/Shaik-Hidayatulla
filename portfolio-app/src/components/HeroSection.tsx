import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.45, 0.9, 0.6, 1.0, 0.72];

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
    <section id="hero" className="relative bg-[#0F172A] pt-28 md:pt-32">
      {/* Asymmetric 60/40 Split Hero */}
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-6 pb-16 md:px-14 lg:grid-cols-12 lg:gap-14 lg:pb-24">
        {/* LEFT (60% ≈ 7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <p className="font-kicker mb-6 text-[12px]">
            Shaik Hidayatulla · Full-Stack &amp; AI Engineer
          </p>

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

          <p className="mt-6 max-w-[560px] text-[16.5px] font-normal leading-[1.65] text-[#CBD5E1]">
            I architect production-grade AI platforms, real-time web applications, and native Android software that turn complex operational challenges into resilient, intuitive products. Every system is engineered end to end for clarity, speed, and real-world impact.
          </p>

          {/* One solid Champagne Gold primary CTA + One thin outlined ghost button */}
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

        {/* RIGHT (40% ≈ 5 cols) — Framed Portrait + Subtle Gold Radial Glow + Floating Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none"
        >
          {/* Ambient Champagne Gold radial glow (rgba(212, 175, 55, 0.1)) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(212, 175, 55, 0.10) 0%, transparent 70%)',
            }}
          />

          {/* Floating Status Pill Badge */}
          <div className="absolute -top-3.5 left-6 z-20 inline-flex items-center gap-2 rounded-full border border-[rgba(212,175,55,0.35)] bg-[#1E293B] px-3.5 py-1.5 shadow-lg">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            <span className="font-kicker text-[10.5px]">Open to 2026 Roles</span>
          </div>

          <div className="relative z-10 overflow-hidden rounded-lg border border-[#334155] bg-[#1E293B] shadow-[0_28px_70px_rgba(15,23,42,0.75)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <PresenterMedia
                media={HERO_PRESENTER_MEDIA}
                state={isPlaying ? 'active' : 'idle'}
                alt="Shaik Hidayatulla studio portrait"
                fitClass="object-cover"
                objectPositionClass="object-top"
                playOncePauseMs={120_000}
                replayTrigger={replayTrigger}
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background: 'linear-gradient(to top, rgba(15,23,42,0.88) 4%, transparent 100%)',
                }}
              />
            </div>

            {/* Subtle Voice Intro Footer Bar */}
            <div className="flex items-center justify-between gap-3 border-t border-[#334155] bg-[#1E293B] px-5 py-3.5">
              <div>
                <p className="font-editorial text-[16px] font-semibold leading-tight text-[#FFFFFF]">
                  Shaik Hidayatulla
                </p>
                <p className="text-[11px] uppercase tracking-[0.1em] text-[#CBD5E1]/80">
                  Andhra Pradesh, India
                </p>
              </div>
              <button
                type="button"
                onClick={toggleIntro}
                className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#0F172A] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF] transition-colors hover:border-[#D4AF37]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] text-[#0F172A]">
                  {isPlaying ? (
                    <Square className="h-1.5 w-1.5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-1.5 w-1.5 fill-current" />
                  )}
                </span>
                <span>{isPlaying ? 'Stop' : 'Intro'}</span>
                <span className="flex h-3 items-end gap-[1.5px]" aria-hidden="true">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className={`wave-bar w-[1.5px] rounded-full bg-[#D4AF37] ${
                        isPlaying ? 'playing opacity-100' : 'opacity-65'
                      }`}
                      style={{
                        height: `${Math.round(h * 11)}px`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Proof & Metrics Strip — 3-column bar separated by 1px #334155 vertical dividers */}
      <div className="border-y border-[#334155] bg-[#1E293B]/60">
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
