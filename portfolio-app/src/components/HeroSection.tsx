import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, MapPin, GraduationCap, Sparkles, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.45, 0.9, 0.62, 1.0, 0.72, 0.55, 0.85];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla — a Full-Stack, Applied AI, and Systems Engineer from Andhra Pradesh, India. I build end-to-end production platforms including RescuELINK emergency dispatch, CyberTrace forensics for Smart India Hackathon 2026, DharaniDrishti AI, SilentMic for Google Meet, and native Android overlays. Scroll down to explore each system in detail.";

export function HeroSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  // Mouse-tilt parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 22 });

  const presenterX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const presenterY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const presenterRotateY = useTransform(smoothX, [-1, 1], [-4, 4]);
  const glowX = useTransform(smoothX, [-1, 1], [18, -18]);
  const glowY = useTransform(smoothY, [-1, 1], [14, -14]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, [mouseX, mouseY]);

  const toggleIntro = () => {
    if (!('speechSynthesis' in window)) {
      setIsPlaying((prev) => !prev);
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(INTRO_SCRIPT);
    utterance.rate = 0.98;
    utterance.pitch = 0.96;

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => /en-IN/i.test(v.lang)) ||
      voices.find((v) => /en-(US|GB)/i.test(v.lang) && /male|daniel|david|google/i.test(v.name)) ||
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
      ref={stageRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#070709] pt-20 lg:items-center"
    >
      {/* Subtle full-bleed atmospheric top-left ambient light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 18% 22%, rgba(155,44,44,0.12) 0%, transparent 65%), radial-gradient(ellipse 48% 58% at 78% 45%, rgba(155,44,44,0.18) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-end gap-8 px-6 pb-10 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-10 lg:pb-0">
        {/* LEFT COLUMN — Title + Synchronized Glassmorphic Lower-Third Card */}
        <div className="relative z-20 order-2 flex flex-col justify-center pb-4 lg:order-1 lg:col-span-6 lg:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#9B2C2C]/40 bg-[#9B2C2C]/12 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B23A3A] shadow-[0_0_10px_#B23A3A]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F3F0]/90">
              Edition 2026 · Engineering Portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,6.4vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#F5F3F0]"
          >
            Shaik
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(120deg, #F5F3F0 0%, #D1524C 52%, #9B2C2C 100%)',
              }}
            >
              Hidayatulla
            </span>
          </motion.h1>

          {/* Synchronized Glassmorphic Lower-Third Intro Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 w-full max-w-[590px] rounded-2xl border border-[#9B2C2C]/30 bg-[#111115]/78 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-7"
          >
            {/* Top accent hairline */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                  Full-Stack · Applied AI &amp; Systems Engineer
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#F5F3F0]">
                  Presenter &amp; Principal Builder
                </p>
              </div>

              {/* Interactive Play Intro Button + Brick-Red Waveform */}
              <button
                type="button"
                onClick={toggleIntro}
                className="group inline-flex items-center gap-3 rounded-full border border-[#9B2C2C]/55 bg-[#9B2C2C]/15 px-4 py-2 transition-all hover:bg-[#9B2C2C]/28 hover:shadow-[0_0_24px_rgba(155,44,44,0.35)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#B23A3A] text-[#F5F3F0]">
                  {isPlaying ? <Square className="h-2.5 w-2.5 fill-current" /> : <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />}
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F3F0]">
                  {isPlaying ? 'Stop Intro' : 'Play Intro'}
                </span>
                <span className="flex h-4 items-end gap-[2.5px]" aria-hidden="true">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className={`wave-bar w-[2px] rounded-full bg-[#B23A3A] ${isPlaying ? 'playing' : ''}`}
                      style={{
                        height: `${Math.round(h * 16)}px`,
                        animationDelay: `${i * 0.11}s`,
                      }}
                    />
                  ))}
                </span>
              </button>
            </div>

            <p className="text-[15px] leading-[1.72] text-[#A39E99]">
              I architect production AI systems, real-time web platforms, and native Android tools that solve high-stakes problems. From autonomous emergency dispatch to cyber forensics and explainable ML, every build is engineered to ship.
            </p>

            {/* Quick Facts */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.06] pt-4 text-xs sm:grid-cols-3">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B23A3A]" />
                <div>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6E6A66]">
                    Location
                  </span>
                  <span className="font-medium text-[#F5F3F0]">AP, India</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B23A3A]" />
                <div>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6E6A66]">
                    Education
                  </span>
                  <span className="font-medium text-[#F5F3F0]">B.Tech CSE · VVITU</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B23A3A]" />
                <div>
                  <span className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6E6A66]">
                    Availability
                  </span>
                  <span className="font-medium text-[#F5F3F0]">Open · 2026 Roles</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#works"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9B2C2C] px-5 py-2.5 text-sm font-semibold text-[#F5F3F0] shadow-[0_10px_30px_rgba(155,44,44,0.38)] transition-all hover:bg-[#B23A3A] hover:shadow-[0_14px_36px_rgba(178,58,58,0.5)]"
              >
                Explore Selected Works
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="resume.html"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#F5F3F0] transition-all hover:border-[#9B2C2C]/60 hover:bg-[#9B2C2C]/12"
              >
                <FileText className="h-4 w-4 text-[#B23A3A]" />
                View Resume
              </a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Frameless Dark Stage for hero-presenter (waist-up) */}
        <div
          className="relative order-1 flex h-[54vh] w-full items-end justify-center lg:order-2 lg:col-span-6 lg:h-[calc(100vh-4rem)]"
          style={{ perspective: '1200px' }}
        >
          {/* Brick-red radial backlight (rgba(155, 44, 44, 0.22)) behind presenter */}
          <motion.div
            aria-hidden="true"
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute bottom-10 left-1/2 h-[78%] w-[88%] -translate-x-1/2 rounded-full blur-[54px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 50% 44%, rgba(155, 44, 44, 0.34) 0%, rgba(155, 44, 44, 0.22) 34%, transparent 72%)',
              }}
            />
          </motion.div>

          {/* Frameless Hero Presenter (seamless edge & bottom gradient blend) */}
          <motion.div
            style={{ x: presenterX, y: presenterY, rotateY: presenterRotateY }}
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-[600px] items-end justify-center"
          >
            {/* Mirrored right-to-left toward the name — plays once on load, pauses 2 min, then replays once */}
            <div className="presenter-mask-hero relative h-full w-full overflow-hidden">
              <PresenterMedia
                media={HERO_PRESENTER_MEDIA}
                state={isPlaying ? 'active' : 'idle'}
                alt="Shaik Hidayatulla presenting his portfolio"
                fitClass="object-cover"
                objectPositionClass="object-top"
                mirror
                playOncePauseMs={120_000}
                replayTrigger={replayTrigger}
                breathePoster
              />
            </div>

            {/* Required bottom gradient mask into #070709 */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%]"
              style={{
                background: 'linear-gradient(to top, #070709 6%, rgba(7,7,9,0.55) 28%, transparent 100%)',
              }}
            />

            {/* Soft dark side vignette framing */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 80% at 52% 40%, transparent 45%, rgba(7,7,9,0.82) 100%)',
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom seamless floor fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28"
        style={{ background: 'linear-gradient(to top, #070709 8%, transparent 100%)' }}
      />
    </section>
  );
}
