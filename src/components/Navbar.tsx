import React from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { portfolioData } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const scrollToSection = (id: string) => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(`#${id}`, true, 'top top');
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-10 md:px-16 py-6 flex items-center justify-between pointer-events-none">
      <button
        onClick={scrollToTop}
        className="pointer-events-auto font-sans text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#1A1A1A] hover:text-[#1D3C8A] transition-colors cursor-pointer"
      >
        {portfolioData.meta.brandName}
      </button>

      <nav className="pointer-events-auto flex items-center gap-5 sm:gap-7">
        <button
          onClick={() => scrollToSection('about')}
          className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#6E6D68] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection('skills')}
          className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#6E6D68] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          Skills
        </button>
        <button
          onClick={() => scrollToSection('work')}
          className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#6E6D68] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          Projects
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#6E6D68] hover:text-[#1A1A1A] transition-colors cursor-pointer"
        >
          Contact
        </button>
      </nav>
    </header>
  );
};
