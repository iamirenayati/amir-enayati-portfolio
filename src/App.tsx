import { MotionConfig } from 'motion/react';
import { AskAmirAI } from './components/chat/AskAmirAI';
import { HeroSection } from './components/hero/HeroSection';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { PrototypesSection } from './components/sections/PrototypesSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B10] text-zinc-100">
        <Navbar />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <PrototypesSection />
          <EducationSection />
          <AskAmirAI />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
