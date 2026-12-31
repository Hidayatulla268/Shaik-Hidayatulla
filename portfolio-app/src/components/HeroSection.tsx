import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.45, 0.9, 0.6, 1.0, 0.72, 0.5];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla — a Full-Stack, Applied AI, and Systems Engineer from Andhra Pradesh, India. I build production platforms including RescuELINK emergency dispatch, CyberTrace forensics for Smart India Hackathon 2026, DharaniDrishti AI, SilentMic for Google Meet, and native Android overlays. Scroll down to explore my selected engineering work.";

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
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
    utterance.pitch = 1.0;
    utterance.volume = 0.92;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en/i.test(v.lang) && /natural|neural|online|aria|samantha|neerja|heera/i.test(v.name)) ||
      voices.find((v) => /en-IN/i.test(v.lang)) ||
      voices.find((v) => /en-(US|GB)/i.test(v.lang) && /google/i.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang));
    if (preferred) utterance.voice = preferred;

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    setIsPlaying(true);
    setReplayTrigger((n) => n + 1);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#060506] pt-20"
    >
      {/* Lightweight zero-blur brick-red radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 48% 58% at 76% 48%, rgba(155,44,44,0.22) 0%, transparent 70%), radial-gradient(ellipse 40% 42% at 14% 28%, rgba(120,30,30,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-end gap-10 px-6 pb-12 md:px-12 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-0">
        {/* LEFT — Editorial Italic Title & Calm Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7"
        >
          <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#C44841]">
            Full-Stack · Applied AI &amp; Systems Engineer
          </p>

          <h1 className="font-editorial text-[clamp(3.6rem,8.4vw,7.4rem)] font-medium leading-[0.88] tracking-[-0.025em] text-[#F5F0E8]">
            Shaik
            <br />
            <span className="italic text-[#C44841]">Hidayatulla</span>
          </h1>

          <p className="mt-7 max-w-[520px] font-editorial text-[clamp(1.2rem,2vw,1.5rem)] italic leading-[1.52] text-[#9E968F]">
            Architecting intelligent web platforms, emergency AI systems, and native Android software — engineered cleanly from concept to production.
          </p>

          {/* Actions Row */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-full bg-[#9B2C2C] px-6 py-3 text-sm font-medium text-[#F5F0E8] transition-colors duration-300 hover:bg-[#B23A3A]"
            >
              <span>Selected Works</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href="resume.html"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-normal text-[#F5F0E8]/90 transition-colors duration-300 hover:border-[#C44841]/60 hover:text-[#F5F0E8]"
            >
              <FileText className="h-4 w-4 text-[#C44841]" />
              <span>Resume</span>
            </a>

            {/* Smooth, subtle Play Intro control (1.1x voice + soft hover) */}
            <button
              type="button"
              onClick={toggleIntro}
              className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 transition-all duration-500 ease-out ${
                isPlaying
                  ? 'border-[#C44841]/55 bg-[#9B2C2C]/18'
                  : 'border-white/[0.10] bg-transparent hover:border-[#C44841]/45 hover:bg-[#9B2C2C]/10'
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#9B2C2C]/75 text-[#F5F0E8] transition-colors duration-300 group-hover:bg-[#B23A3A]/85">
                {isPlaying ? (
                  <Square className="h-2 w-2 fill-current" />
                ) : (
                  <Play className="ml-0.5 h-2 w-2 fill-current" />
                )}
              </span>
              <span className="font-editorial text-[15px] italic tracking-wide text-[#F5F0E8]/85 transition-colors duration-300 group-hover:text-[#F5F0E8]">
                {isPlaying ? 'Stop Intro' : 'Play Intro'}
              </span>
              <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                {WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className={`wave-bar w-[1.5px] rounded-full bg-[#C44841]/80 ${
                      isPlaying ? 'playing opacity-100' : 'opacity-60'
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

          {/* Hairline Editorial Meta Strip */}
          <div className="mt-12 grid max-w-[540px] grid-cols-3 gap-6 border-t border-white/[0.08] pt-5">
            <div>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6C6560]">
                Location
              </span>
              <span className="mt-0.5 block font-editorial text-lg italic text-[#F5F0E8]">
                Andhra Pradesh, IN
              </span>
            </div>
            <div>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6C6560]">
                Education
              </span>
              <span className="mt-0.5 block font-editorial text-lg italic text-[#F5F0E8]">
                B.Tech CSE · VVITU
              </span>
            </div>
            <div>
              <span className="block font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6C6560]">
                Status
              </span>
              <span className="mt-0.5 block font-editorial text-lg italic text-[#C44841]">
                Open · 2026 Roles
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT — Clean, Zero-Lag Presenter Stage (mirrored right-to-left, plays once -> 2m pause) */}
        <div className="relative order-1 mx-auto w-full max-w-[440px] lg:order-2 lg:col-span-5 lg:max-w-none">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#060506] lg:aspect-[4/5]">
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

            {/* Cheap hardware-accelerated vignette overlays blending seamlessly into #060506 */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
              style={{
                background: 'linear-gradient(to top, #060506 4%, rgba(6,5,6,0.5) 36%, transparent 100%)',
              }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[22%]"
              style={{ background: 'linear-gradient(to right, #060506 0%, transparent 100%)' }}
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-[18%]"
              style={{ background: 'linear-gradient(to left, #060506 0%, transparent 100%)' }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[14%]"
              style={{ background: 'linear-gradient(to bottom, #060506 0%, transparent 100%)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
