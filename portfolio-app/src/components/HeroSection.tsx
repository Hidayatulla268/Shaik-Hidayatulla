import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.42, 0.85, 0.56, 1.0, 0.7, 0.46];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla, a Full-Stack and Applied AI Engineer from Andhra Pradesh, India. I build practical, reliable software across emergency response systems, cyber forensics, explainable machine learning, real-time web apps, and Android. Feel free to explore my work below.";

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
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0F172A]"
    >
      {/* Gentle ambient Champagne Gold backlighting (rgba(212, 175, 55, 0.08)) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 56% at 22% 40%, rgba(212, 175, 55, 0.08) 0%, transparent 72%), radial-gradient(ellipse 48% 58% at 78% 48%, rgba(212, 175, 55, 0.08) 0%, transparent 72%)',
        }}
      />

      {/* Seamless full-bleed studio portrait melting straight into Midnight Navy #0F172A */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] lg:block">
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
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #0F172A 0%, rgba(15,23,42,0.92) 16%, rgba(15,23,42,0.48) 42%, rgba(15,23,42,0.12) 72%, rgba(15,23,42,0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #0F172A 2%, rgba(15,23,42,0.42) 22%, transparent 50%, rgba(15,23,42,0.58) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-16 pt-28 md:px-14 lg:py-28">
        {/* Mobile blended portrait */}
        <div className="relative mx-auto mb-8 aspect-[4/5] w-full max-w-[330px] lg:hidden">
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
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 78% at 50% 42%, transparent 38%, #0F172A 96%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
            style={{
              background: 'linear-gradient(to top, #0F172A 8%, transparent 100%)',
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[660px]"
        >
          {/* Kicker */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D4AF37]" />
            <span className="font-kicker text-[11px]">
              Full-Stack · Applied AI &amp; Systems Engineer
            </span>
          </div>

          {/* Editorial Prestige Headline */}
          <h1 className="font-editorial text-[clamp(3rem,6.4vw,5.4rem)] font-bold leading-[1.02] text-[#FFFFFF]">
            Shaik{' '}
            <span className="font-editorial-italic text-[#D4AF37]">
              Hidayatulla
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[540px] text-[16.5px] font-normal leading-[1.65] text-[#CBD5E1]">
            Software engineer crafting refined, dependable systems across autonomous emergency dispatch, cyber forensics, explainable machine learning, real-time web applications, and native Android.
          </p>

          {/* Champagne Gold CTA Row + Smooth Male Voice Intro */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded bg-[#D4AF37] px-6 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[#0F172A] transition-colors duration-200 hover:bg-[#B8962E]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="resume.html"
              className="inline-flex items-center gap-2 rounded border border-[#334155] bg-[#1E293B] px-6 py-3 text-[13px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
            >
              <FileText className="h-4 w-4 text-[#D4AF37]" />
              Resume
            </a>

            <button
              type="button"
              onClick={toggleIntro}
              className={`group inline-flex items-center gap-2.5 rounded border px-4 py-3 transition-all duration-300 ${
                isPlaying
                  ? 'border-[#D4AF37]/60 bg-[#1E293B]'
                  : 'border-[#334155] bg-[#1E293B]/70 hover:border-[#D4AF37]/40'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D4AF37] text-[#0F172A] transition-colors group-hover:bg-[#B8962E]">
                {isPlaying ? (
                  <Square className="h-2 w-2 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-2 w-2 fill-current" />
                )}
              </span>
              <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#FFFFFF]">
                {isPlaying ? 'Stop' : 'Intro'}
              </span>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`wave-bar w-[1.5px] rounded-full bg-[#D4AF37] ${
                      isPlaying ? 'playing opacity-100' : 'opacity-65'
                    }`}
                    style={{
                      height: `${Math.round(h * 13)}px`,
                      animationDelay: `${i * 0.12}s`,
                    }}
                  />
                ))}
              </span>
            </button>
          </div>

          {/* Executive Metrics Row */}
          <div className="mt-14 grid max-w-[540px] grid-cols-3 divide-x divide-[#334155] border-y border-[#334155] py-5">
            <div className="pr-5">
              <div className="font-editorial text-2xl font-bold text-[#FFFFFF]">7+</div>
              <div className="font-kicker mt-1 text-[10px]">Flagship Builds</div>
            </div>
            <div className="px-5">
              <div className="font-editorial text-2xl font-bold text-[#FFFFFF]">5+</div>
              <div className="font-kicker mt-1 text-[10px]">Live Systems</div>
            </div>
            <div className="pl-5">
              <div className="font-editorial text-2xl font-bold text-[#D4AF37]">2026</div>
              <div className="font-kicker mt-1 text-[10px]">SIH Track</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
