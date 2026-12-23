import {MotionConfig} from 'motion/react';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutSection} from './components/AboutSection';
import {PortfolioSection} from './components/PortfolioSection';
import {JourneySection} from './components/JourneySection';
import {MilestonesSection} from './components/MilestonesSection';
import {PerspectivesSection} from './components/PerspectivesSection';
import {ContactSection} from './components/ContactSection';
import {RiverFlow} from './components/RiverFlow';
import {Footer} from './components/Footer';
import {WaveSectionDivider} from './components/WaterElements';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5FAFC] text-[#29465C]">
        <Navbar />
        <RiverFlow />

        <main id="main-content">
          {/* 1. Hero */}
          <HeroSection />

          {/* 2. About */}
          <AboutSection />
          {/* 3. Projects */}
          <PortfolioSection />
          {/* 4. Journey */}
          <JourneySection />
          {/* 5. Dấu ấn (Achievements & Certificates) */}
          <MilestonesSection />

          {/* 6. Perspectives (automatically hidden when empty) */}
          <PerspectivesSection />

          {/* Curved SVG wave edge down into deep-ocean Contact */}
          <WaveSectionDivider
            topColor="#DDF2FA"
            bottomColor="#123B5D"
            strokeColor="#83C5E8"
            variant="gentle"
          />

          {/* 7. Contact */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
