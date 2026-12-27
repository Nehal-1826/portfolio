import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { FloatingIdBadge } from './components/FloatingIdBadge';
import { HeroSection } from './components/HeroSection';
import { IdentitySection } from './components/IdentitySection';
import { SkillsSection } from './components/SkillsSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { CertificationsSection } from './components/CertificationsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const smootherRef = useRef<ScrollSmoother | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      smootherRef.current = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.45,
        effects: true,
        smoothTouch: 0.15,
        normalizeScroll: true,
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (preloaderDone) {
      ScrollTrigger.refresh();
    }
  }, [preloaderDone]);

  return (
    <div className="relative min-h-screen bg-[#F6F5F0] text-[#1A1A1A] paper-grain">
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <Navbar />
      <FloatingIdBadge ready={preloaderDone} />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <HeroSection ready={preloaderDone} />
            <IdentitySection />
            <SkillsSection />
            <SelectedWorkSection />
            <CertificationsSection />
            <AchievementsSection />
            <ExperienceSection />
            <ProcessSection />
          </main>

          <ContactSection />
        </div>
      </div>
    </div>
  );
}

export default App;
