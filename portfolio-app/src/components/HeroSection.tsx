import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.42, 0.88, 0.56, 1.0, 0.72, 0.48];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla, a Full-Stack, Applied AI, and Systems Engineer from Andhra Pradesh, India. I design and build production platforms including RescuELINK emergency dispatch, CyberTrace forensics for Smart India Hackathon 2026, DharaniDrishti AI, SilentMic for Google Meet, and native Android overlays. Scroll down to explore my selected engineering work.";

/** Pick the smoothest available male English voice (avoids harsh or high-pitched defaults). */
function pickSmoothMaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const malePatterns = [
    /google uk english male/i,
    /microsoft (prabhat|ravi|andrew|brian|guy|ryan|william|eric|christopher).*online|natural/i,
    /prabhat|rishi|ravi/i,
    /(daniel|oliver|arthur|aaron|nathan|alex|tom|thomas|liam|james|ryan|brian|andrew|guy)/i,
    /microsoft (david|mark|george|richard)/i,
    /male/i,
  ];
  const femaleExclude = /female|zira|hazel|susan|aria|jenny|michelle|samantha|victoria|karen|moira|tessa|neerja|heera|kalpana|veena|lekha|fiona|serena|martha/i;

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
      // Pre-load system voices so the first click gets the best male voice immediately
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
    utterance.rate = 1.1;   // Crisp 1.1x pace
    utterance.pitch = 0.88; // Smooth, warm male pitch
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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#08080A] pt-20"
    >
      {/* Clean zero-blur directional radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 58% at 78% 48%, rgba(163,44,44,0.20) 0%, transparent 72%), radial-gradient(ellipse 36% 40% at 12% 24%, rgba(130,32,32,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-6 pb-14 md:px-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:gap-10 lg:pb-0">
        {/* LEFT — Mixed Typography: Upright Space Grotesk + Single Instrument Serif Italic Accent */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/[0.10] bg-[#0F0E10] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C94942]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9D9690]">
              Available for 2026 Engineering Roles
            </span>
          </div>

          <h1 className="font-grotesk text-[clamp(3.1rem,7.2vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#F4F1EC]">
            Shaik
            <br />
            <span className="font-accent text-[clamp(3.6rem,8.1vw,7.1rem)] font-normal tracking-[-0.015em] text-[#C94942]">
              Hidayatulla
            </span>
          </h1>

          <p className="mt-6 max-w-[540px] text-[15.5px] leading-[1.78] text-[#9D9690]">
            Full-Stack, Applied AI, and Systems Engineer from Andhra Pradesh, India. I build production-ready software spanning autonomous emergency dispatch, cyber forensics, explainable ML, real-time web apps, and native Android overlays.
          </p>

          {/* Clean Action Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-lg bg-[#A32C2C] px-6 py-3 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors duration-200 hover:bg-[#B83939]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="resume.html"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0F0E10] px-6 py-3 font-grotesk text-sm font-medium text-[#F4F1EC] transition-colors duration-200 hover:border-[#C94942]/60"
            >
              <FileText className="h-4 w-4 text-[#C94942]" />
              <span>Resume</span>
            </a>

            {/* Smooth, Subtle Voice Intro Control (Male · Smooth Pitch · 1.1x) */}
            <button
              type="button"
              onClick={toggleIntro}
              className={`group inline-flex items-center gap-2.5 rounded-lg border px-4 py-3 transition-all duration-500 ease-out ${
                isPlaying
                  ? 'border-[#C94942]/55 bg-[#A32C2C]/14'
                  : 'border-white/[0.10] bg-[#0F0E10] hover:border-[#C94942]/45 hover:bg-[#141214]'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A32C2C]/80 text-[#F4F1EC] transition-colors duration-300 group-hover:bg-[#C94942]/90">
                {isPlaying ? (
                  <Square className="h-2 w-2 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-2 w-2 fill-current" />
                )}
              </span>
              <span className="font-grotesk text-xs font-medium tracking-wide text-[#F4F1EC]/85 transition-colors group-hover:text-[#F4F1EC]">
                {isPlaying ? 'Stop Intro' : 'Play Intro'}
              </span>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`wave-bar w-[1.5px] rounded-full bg-[#C94942]/80 ${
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

          {/* Crisp Architectural Meta Strip */}
          <div className="mt-11 grid max-w-[540px] grid-cols-3 border border-white/[0.08] bg-[#0F0E10]/90">
            <div className="border-r border-white/[0.08] p-4">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#68625E]">
                Focus
              </span>
              <span className="mt-1 block font-grotesk text-sm font-medium text-[#F4F1EC]">
                AI &amp; Full-Stack
              </span>
            </div>
            <div className="border-r border-white/[0.08] p-4">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#68625E]">
                Education
              </span>
              <span className="mt-1 block font-grotesk text-sm font-medium text-[#F4F1EC]">
                B.Tech · VVITU
              </span>
            </div>
            <div className="p-4">
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#68625E]">
                Flagships
              </span>
              <span className="mt-1 block font-grotesk text-sm font-medium text-[#C94942]">
                7 Live Builds
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — Framed Architectural Presenter Stage (Mirrored Right-to-Left, Plays Once → 2m Pause) */}
        <div className="relative order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#08080A] lg:aspect-[4/5]">
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-[#A32C2C] via-[#C94942]/60 to-transparent" />
            <PresenterMedia
              media={HERO_PRESENTER_MEDIA}
              state={isPlaying ? 'active' : 'idle'}
              alt="Shaik Hidayatulla presenting his portfolio"
              fitClass="object-cover"
              objectPositionClass="object-top"
              mirror
              playOncePauseMs={120_000}
              replayTrigger={replayTrigger}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
              style={{
                background: 'linear-gradient(to top, #08080A 5%, rgba(8,8,10,0.45) 42%, transparent 100%)',
              }}
            />
            <div className="absolute inset-x-5 bottom-4 z-20 flex items-end justify-between">
              <div>
                <p className="font-grotesk text-sm font-semibold text-[#F4F1EC]">Shaik Hidayatulla</p>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#9D9690]">
                  Andhra Pradesh, India
                </p>
              </div>
              <span className="font-accent text-lg text-[#C94942]">2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
