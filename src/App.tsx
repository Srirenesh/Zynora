import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './config/site';
import { BootScreen } from './components/BootScreen';
import { DesktopCursor } from './components/DesktopCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { CollegeProjectsSection } from './components/CollegeProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string>('');
  const [prefillNote, setPrefillNote] = useState<string>('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active section in viewport for sticky navbar indicator
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectServiceForEnquiry = useCallback(
    (serviceLabel: string) => {
      setSelectedService(serviceLabel);
      setPrefillNote('');
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  const handleEnquireAcademic = useCallback(
    (selectedDegree: string | null) => {
      setSelectedService('College / Academic Project (UG / PG)');
      setPrefillNote(
        selectedDegree
          ? `Degree Track: ${selectedDegree}\nTopic / Domain: `
          : 'Degree Track (UG/PG): \nTopic / Domain: ',
      );
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--zynora-bg)] text-[var(--zynora-text)] transition-colors duration-200">
        <AnimatePresence>
          {!bootComplete && <BootScreen onComplete={() => setBootComplete(true)} />}
        </AnimatePresence>

        <DesktopCursor />

        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main>
          <HeroSection
            onExploreServices={() => scrollToSection('services')}
            onStartProject={() => scrollToSection('contact')}
          />

          <ServicesSection onSelectServiceForEnquiry={handleSelectServiceForEnquiry} />

          <CollegeProjectsSection onEnquireAcademic={handleEnquireAcademic} />

          <ProcessSection onStartProject={() => scrollToSection('contact')} />

          <AboutSection />

          <ContactSection preselectedService={selectedService} prefillNote={prefillNote} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
