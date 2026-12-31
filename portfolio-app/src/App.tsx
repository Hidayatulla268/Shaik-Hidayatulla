import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { AboutSection } from './components/AboutSection';
import { SkillsExperience } from './components/SkillsExperience';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F5F5F7]">
        <Navbar />
        <main>
          <HeroSection />
          <SelectedWorks />
          <AboutSection />
          <SkillsExperience />
        </main>
        <FooterCTA />
      </div>
    </MotionConfig>
  );
}
