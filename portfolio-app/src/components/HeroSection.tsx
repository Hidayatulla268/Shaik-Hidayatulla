import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Play, Square } from 'lucide-react';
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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#090606]"
    >
      {/* FULL-BLEED BACKGROUND PRESENTER — Zero box, zero border, melts directly into #090606 */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] lg:block">
        <PresenterMedia
          media={HERO_PRESENTER_MEDIA}
          state={isPlaying ? 'active' : 'idle'}
          alt="Shaik Hidayatulla studio portrait"
          fitClass="object-cover"
          objectPositionClass="object-top"
          playOncePauseMs={120_000}
          replayTrigger={replayTrigger}
        />

        {/* Smooth feathered blend merging portrait seamlessly into the #090606 page canvas */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #090606 0%, rgba(9,6,6,0.92) 14%, rgba(9,6,6,0.48) 38%, rgba(9,6,6,0.10) 68%, rgba(9,6,6,0.72) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #090606 2%, rgba(9,6,6,0.45) 22%, transparent 48%, rgba(9,6,6,0.55) 100%)',
          }}
        />
        {/* Subtle warm brick-red studio rim glow tying page & portrait together */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 58% at 62% 42%, rgba(158,42,43,0.16) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Content Container sitting organically inside the same unified canvas */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-16 pt-28 md:px-14 lg:py-28">
        {/* Mobile blended portrait (seamless, no box) */}
        <div className="relative mx-auto mb-8 aspect-[4/5] w-full max-w-[340px] lg:hidden">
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
                'radial-gradient(ellipse 68% 78% at 50% 42%, transparent 38%, #090606 96%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
            style={{
              background: 'linear-gradient(to top, #090606 8%, transparent 100%)',
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[640px]"
        >
          <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C2453F]">
            Hello, I’m · Full-Stack &amp; Applied AI Engineer
          </p>

          <h1 className="font-grotesk text-[clamp(3.1rem,6.8vw,5.8rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-[#F4EFEA]">
            Shaik{' '}
            <span className="font-accent text-[clamp(3.6rem,7.8vw,6.6rem)] font-normal tracking-[-0.01em] text-[#C2453F]">
              Hidayatulla
            </span>
          </h1>

          <p className="mt-6 max-w-[510px] text-[16px] leading-[1.78] text-[#B0A6A0]">
            Computer Science engineer building thoughtful, dependable software across emergency AI, cyber forensics, explainable machine learning, real-time web apps, and Android.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-full bg-[#9E2A2B] px-6 py-3 text-sm font-medium text-[#F4EFEA] transition-colors duration-200 hover:bg-[#B43435]"
            >
              View Work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="resume.html"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-[#F4EFEA]/90 transition-colors duration-200 hover:border-[#C2453F]/60 hover:text-[#F4EFEA]"
            >
              <FileText className="h-4 w-4 text-[#C2453F]" />
              Resume
            </a>

            {/* Smooth, restrained male voice intro control (1.1x) */}
            <button
              type="button"
              onClick={toggleIntro}
              className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 transition-all duration-500 ease-out ${
                isPlaying
                  ? 'border-[#C2453F]/55 bg-[#9E2A2B]/16'
                  : 'border-white/[0.10] bg-transparent hover:border-[#C2453F]/45 hover:bg-[#9E2A2B]/10'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#9E2A2B]/80 text-[#F4EFEA] transition-colors duration-300 group-hover:bg-[#C2453F]">
                {isPlaying ? (
                  <Square className="h-2 w-2 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-2 w-2 fill-current" />
                )}
              </span>
              <span className="text-xs font-medium tracking-wide text-[#F4EFEA]/85 transition-colors group-hover:text-[#F4EFEA]">
                {isPlaying ? 'Stop Intro' : 'Play Intro'}
              </span>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`wave-bar w-[1.5px] rounded-full bg-[#C2453F]/80 ${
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

          {/* Quiet open metadata footer line */}
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/[0.08] pt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#9F9590]">
            <span>Andhra Pradesh, India</span>
            <span className="text-[#C2453F]">·</span>
            <span>B.Tech CSE · VVITU</span>
            <span className="text-[#C2453F]">·</span>
            <span className="text-[#F4EFEA]">Open for 2026 Roles</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
