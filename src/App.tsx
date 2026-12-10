import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { BackgroundEffects } from './components/BackgroundEffects';
import { CertificationsEventsSection } from './components/CertificationsEventsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgressAndTop } from './components/ScrollProgressAndTop';
import { SkillsSection } from './components/SkillsSection';
import { ThemeProvider } from './context/ThemeContext';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 750);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <LoadingScreen isVisible={isLoading} />
        <BackgroundEffects />
        <ScrollProgressAndTop />
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <CertificationsEventsSection />
          <ContactSection />
        </main>
        <Footer />
      </MotionConfig>
    </ThemeProvider>
  );
};

export default App;
