import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, FileText, MapPin, GraduationCap, Sparkles, Play, Square } from 'lucide-react';
import { HERO_PRESENTER_MEDIA } from '../data/presenterMedia';
import { PresenterMedia } from './PresenterMedia';

const WAVE_HEIGHTS = [0.42, 0.88, 0.58, 1.0, 0.72, 0.52, 0.84];

const INTRO_SCRIPT =
  "Hi, I'm Shaik Hidayatulla — a Full-Stack, Applied AI, and Systems Engineer from Andhra Pradesh, India. I architect production platforms including RescuELINK emergency dispatch, CyberTrace forensics for Smart India Hackathon 2026, DharaniDrishti AI, SilentMic for Google Meet, and native Android overlays. Scroll down to explore my selected engineering work.";

export function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  // Subtle, grounded studio parallax on backlight only (keeps presenter razor sharp & composed)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 24 });
  const glowX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const glowY = useTransform(smoothY, [-1, 1], [-16, 16]);
  const stageX = useTransform(smoothX, [-1, 1], [-5, 5]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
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
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#070709] pt-20 lg:items-center"
    >
      {/* Subtle architectural top ambient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 16% 24%, rgba(155,44,44,0.11) 0%, transparent 65%), radial-gradient(ellipse 46% 56% at 78% 46%, rgba(155,44,44,0.18) 0%, transparent 68%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-end gap-8 px-6 pb-10 lg:min-h-[calc(100vh-5rem)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-10 lg:pb-0">
        {/* LEFT — Editorial Title & Executive Glass Lower-Third */}
        <div className="relative z-20 order-2 flex flex-col justify-center pb-4 lg:order-1 lg:col-span-6 lg:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#9B2C2C]/40 bg-[#9B2C2C]/12 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B23A3A] shadow-[0_0_10px_#B23A3A]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F3F0]/90">
              Engineering Portfolio · 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,6.3vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#F5F3F0]"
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

          {/* Glassmorphic Lower-Third Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 w-full max-w-[590px] rounded-2xl border border-white/[0.08] bg-[#111115]/82 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:p-7"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B23A3A]">
                  Full-Stack · Applied AI &amp; Systems Engineer
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F5F3F0]">
                  Building production systems end to end
                </p>
              </div>

              {/* Smooth, Refined Play Intro Control + Waveform */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={toggleIntro}
                className={`group inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-all duration-500 ease-out ${
                  isPlaying
                    ? 'border-[#B23A3A]/55 bg-[#9B2C2C]/16 shadow-[0_0_20px_rgba(155,44,44,0.20)]'
                    : 'border-white/[0.10] bg-white/[0.025] hover:border-[#B23A3A]/45 hover:bg-[#9B2C2C]/10 hover:shadow-[0_0_16px_rgba(155,44,44,0.14)]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full transition-all duration-500 ease-out ${
                    isPlaying
                      ? 'bg-[#B23A3A]/90 text-[#F5F3F0]'
                      : 'bg-[#9B2C2C]/75 text-[#F5F3F0]/90 group-hover:bg-[#B23A3A]/85'
                  }`}
                >
                  {isPlaying ? (
                    <Square className="h-2.5 w-2.5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                  )}
                </span>
                <span className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-[#F5F3F0]/85 transition-colors duration-300 group-hover:text-[#F5F3F0]">
                  {isPlaying ? 'Stop Intro' : 'Play Intro'}
                </span>
                <span className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  {WAVE_HEIGHTS.map((h, i) => (
                    <span
                      key={i}
                      className={`wave-bar w-[1.5px] rounded-full bg-[#C75A53]/80 transition-opacity duration-300 group-hover:opacity-100 ${
                        isPlaying ? 'playing opacity-100' : 'opacity-70'
                      }`}
                      style={{
                        height: `${Math.round(h * 14)}px`,
                        animationDelay: `${i * 0.12}s`,
                      }}
                    />
                  ))}
                </span>
              </motion.button>
            </div>

            <p className="text-[15px] leading-[1.72] text-[#A39E99]">
              I design and ship high-reliability AI platforms, real-time web applications, and native Android tools. From autonomous emergency dispatch to cyber forensics and explainable ML, every project is built for real-world scale.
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

            {/* Primary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="#works"
                className="inline-flex items-center gap-2 rounded-lg bg-[#9B2C2C] px-5 py-2.5 text-sm font-semibold text-[#F5F3F0] shadow-[0_10px_30px_rgba(155,44,44,0.36)] transition-colors hover:bg-[#B23A3A]"
              >
                Explore Selected Works
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                href="resume.html"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#F5F3F0] transition-colors hover:border-[#9B2C2C]/60 hover:bg-[#9B2C2C]/12"
              >
                <FileText className="h-4 w-4 text-[#B23A3A]" />
                View Resume
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Calm, Grounded Frameless Hero Presenter Stage */}
        <div className="relative order-1 flex h-[54vh] w-full items-end justify-center lg:order-2 lg:col-span-6 lg:h-[calc(100vh-4rem)]">
          {/* Dynamic Brick-Red Radial Backlight reacting smoothly to pointer */}
          <motion.div
            aria-hidden="true"
            style={{ x: glowX, y: glowY }}
            className="pointer-events-none absolute bottom-10 left-1/2 h-[76%] w-[86%] -translate-x-1/2 rounded-full blur-[56px]"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(155, 44, 44, 0.30) 0%, rgba(155, 44, 44, 0.18) 38%, transparent 74%)',
              }}
            />
          </motion.div>

          {/* Grounded Presenter — Mirrored Right-to-Left Toward Name, Plays Once → 2m Pause → Replay */}
          <motion.div
            style={{ x: stageX }}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-full w-full max-w-[540px] items-end justify-center"
          >
            <div className="presenter-mask-hero relative h-full w-full">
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
            </div>

            {/* Seamless bottom gradient into #070709 */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%]"
              style={{
                background: 'linear-gradient(to top, #070709 6%, rgba(7,7,9,0.5) 32%, transparent 100%)',
              }}
            />
          </motion.div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24"
        style={{ background: 'linear-gradient(to top, #070709 10%, transparent 100%)' }}
      />
    </section>
  );
}
