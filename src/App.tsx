import { useRef } from 'react';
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
import type { ScrollCoreProxy } from './components/webgl/IntelligenceCoreCanvas';
import { LanguageProvider } from './context/LanguageContext';
import { useScrollChoreography } from './hooks/useScrollChoreography';

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollProxyRef = useRef<ScrollCoreProxy>({ progress: 0 });

  useScrollChoreography(rootRef, scrollProxyRef);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div
          ref={rootRef}
          className="relative min-h-screen overflow-x-clip bg-background text-foreground"
        >
          {/* Subtle studio paper grain */}
          <div
            aria-hidden="true"
            className="film-grain pointer-events-none fixed inset-0 z-40"
          />

          <Navbar />
          <main id="main-content" className="relative z-10">
            <HeroSection scrollProxyRef={scrollProxyRef} />
            <AboutSection />
            <ProjectsSection />
            <PrototypesSection />
            <ExperienceSection />
            <EducationSection />
            <AskAmirAI />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
