import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { SkillsExperience } from './components/SkillsExperience';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060506] text-[#F5F0E8]">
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
