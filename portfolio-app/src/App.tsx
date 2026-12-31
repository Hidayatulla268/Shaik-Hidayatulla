import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SelectedWorks } from './components/SelectedWorks';
import { AboutExpertiseSection } from './components/AboutExpertiseSection';
import { FooterCTA } from './components/FooterCTA';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F172A] text-[#FFFFFF]">
        <Navbar />
        <main>
          <HeroSection />
          <SelectedWorks />
          <AboutExpertiseSection />
        </main>
        <FooterCTA />
      </div>
    </MotionConfig>
  );
}
