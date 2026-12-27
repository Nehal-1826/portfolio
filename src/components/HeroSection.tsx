import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { portfolioData } from '../data/portfolioData';
import { BotanicalShadow } from './BotanicalShadow';
import { IdCardVisual } from './IdCardVisual';

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const scrollTo = (id: string) => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(`#${id}`, true, 'top top');
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center px-6 sm:px-10 md:px-16 pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle botanical shadow in top-right */}
      <BotanicalShadow className="absolute -top-10 -right-10 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px]" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-6 h-[1px] bg-[#9B9890]" />
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#6E6D68]">
              PORTFOLIO &nbsp; {portfolioData.meta.portfolioYear}
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="font-serif-editorial font-light text-5xl sm:text-6xl md:text-[72px] leading-[1.06] tracking-[-0.02em] text-[#1A1A1A]">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="block"
            >
              Hello,
            </motion.span>
            <span className="block my-1 min-h-[1.15em]">
              <span
                className={`font-script text-[1.22em] text-[#1D3C8A] inline-block pr-3 ${
                  ready ? 'animate-write-reveal' : 'opacity-0'
                }`}
              >
                I&apos;m {portfolioData.profile.firstName}
              </span>
            </span>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.26 }}
              className="block italic font-light text-[0.94em] tracking-[-0.015em]"
            >
              {portfolioData.profile.shortRole}
            </motion.span>
          </h1>

          {/* Intro Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-7 max-w-md font-serif-editorial text-lg sm:text-xl leading-relaxed text-[#6E6D68]"
          >
            {portfolioData.profile.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <button
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#1D3C8A] text-white hover:bg-[#162F6E] transition-all duration-300 shadow-[0_10px_28px_-6px_rgba(29,60,138,0.45)] cursor-pointer"
            >
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-medium">
                {portfolioData.profile.heroCtaLabel}
              </span>
              <span className="w-8 h-8 rounded-full bg-white text-[#1D3C8A] flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            <button
              onClick={() => scrollTo('about')}
              className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#6E6D68] hover:text-[#1A1A1A] transition-colors cursor-pointer"
            >
              ABOUT {portfolioData.profile.firstName}
            </button>
          </motion.div>
        </div>

        {/* Mobile/Tablet Inline ID Badge (Desktop uses FloatingIdBadge) */}
        <div className="lg:hidden flex justify-center pt-16 pb-6">
          <IdCardVisual isFlipped={false} showLanyard={true} />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="absolute bottom-8 left-6 sm:left-10 md:left-16 flex items-center gap-3"
      >
        <span className="w-[1px] h-6 bg-[#B8B5AD]" />
        <span className="font-mono-tech text-[9px] tracking-[0.25em] uppercase text-[#8A8882]">
          SCROLL
        </span>
      </motion.div>
    </section>
  );
};
