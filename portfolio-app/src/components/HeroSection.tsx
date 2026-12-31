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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#0B0B0D]"
    >
      {/* Subtle ambient Brick Red radial glow (rgba(184, 41, 47, 0.12)) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 56% at 20% 42%, rgba(184, 41, 47, 0.12) 0%, transparent 70%), radial-gradient(ellipse 48% 58% at 78% 46%, rgba(184, 41, 47, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Full-bleed seamless right-side portrait melting straight into #0B0B0D */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[60%] lg:block">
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
              'linear-gradient(90deg, #0B0B0D 0%, rgba(11,11,13,0.92) 15%, rgba(11,11,13,0.45) 40%, rgba(11,11,13,0.08) 70%, rgba(11,11,13,0.75) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, #0B0B0D 2%, rgba(11,11,13,0.45) 22%, transparent 48%, rgba(11,11,13,0.55) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 pb-16 pt-28 md:px-12 lg:py-28">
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
                'radial-gradient(ellipse 68% 78% at 50% 42%, transparent 38%, #0B0B0D 96%)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
            style={{
              background: 'linear-gradient(to top, #0B0B0D 8%, transparent 100%)',
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[660px]"
        >
          {/* Kicker */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded border border-[#242429] bg-[#141418] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8292F]" />
            <span className="font-code text-[12px] text-[#8E8E93]">
              Open to 2026 Engineering Roles
            </span>
          </div>

          {/* Hero Title — Space Grotesk Bold 700, tight -0.03em */}
          <h1 className="font-heading text-[clamp(3.1rem,6.8vw,5.7rem)] font-bold leading-[0.98] tracking-[-0.03em] text-[#F5F5F7]">
            Shaik
            <br />
            <span className="text-[#B8292F]">Hidayatulla</span>
          </h1>

          {/* Role line */}
          <p className="font-code mt-5 text-[13px] text-[#F5F5F7]/85">
            Full-Stack · Applied AI &amp; Systems Engineer
          </p>

          {/* Body Text — Plus Jakarta Sans 400, line-height 1.6 */}
          <p className="font-body mt-5 max-w-[540px] text-[16px] font-normal leading-[1.6] text-[#8E8E93]">
            Software engineer building dependable, production-grade systems across autonomous emergency dispatch, cyber forensics, explainable machine learning, real-time web tooling, and native Android.
          </p>

          {/* Primary & Secondary CTAs + Smooth Male Voice Intro */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#works"
              className="font-heading inline-flex items-center gap-2 rounded bg-[#B8292F] px-6 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-200 hover:bg-[#961E23]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="resume.html"
              className="font-heading inline-flex items-center gap-2 rounded border border-[#242429] bg-[#141418] px-6 py-3 text-sm font-semibold text-[#F5F5F7] transition-colors duration-200 hover:border-[#B8292F]"
            >
              <FileText className="h-4 w-4 text-[#B8292F]" />
              Resume
            </a>

            <button
              type="button"
              onClick={toggleIntro}
              className={`group inline-flex items-center gap-2.5 rounded border px-4 py-3 transition-all duration-300 ${
                isPlaying
                  ? 'border-[#B8292F] bg-[#141418]'
                  : 'border-[#242429] bg-[#141418] hover:border-[#B8292F]/70'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B8292F] text-[#F5F5F7] transition-colors group-hover:bg-[#961E23]">
                {isPlaying ? (
                  <Square className="h-2 w-2 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-2 w-2 fill-current" />
                )}
              </span>
              <span className="font-code text-[12px] text-[#F5F5F7]">
                {isPlaying ? 'Stop' : 'Intro'}
              </span>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`wave-bar w-[1.5px] rounded-full bg-[#B8292F] ${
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

          {/* Sharp Bento Metrics Strip */}
          <div className="mt-12 grid max-w-[560px] grid-cols-3 divide-x divide-[#242429] rounded border border-[#242429] bg-[#141418]">
            <div className="p-4">
              <div className="font-heading text-2xl font-bold text-[#F5F5F7]">7+</div>
              <div className="font-code mt-1 text-[12px] text-[#8E8E93]">Flagships</div>
            </div>
            <div className="p-4">
              <div className="font-heading text-2xl font-bold text-[#F5F5F7]">5+</div>
              <div className="font-code mt-1 text-[12px] text-[#8E8E93]">Live Apps</div>
            </div>
            <div className="p-4">
              <div className="font-heading text-2xl font-bold text-[#B8292F]">2026</div>
              <div className="font-code mt-1 text-[12px] text-[#8E8E93]">SIH Track</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
