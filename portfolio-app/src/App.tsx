import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { SkillsExperience } from './components/SkillsExperience';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070709] text-[#F5F3F0]">
        {/* Fixed subtle CSS film-grain overlay (opacity: 0.03) */}
        <div className="film-grain" aria-hidden="true" />

        {/* Subtle cinema scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-[#9B2C2C] via-[#D1524C] to-[#F5F3F0]/80"
        />

        <Navbar />
        <main>
          <HeroSection />
          <SelectedWorks />
          <SkillsExperience />
        </main>
        <FooterCTA />
      </div>
    </MotionConfig>
  );
}
