import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BotanicalShadow } from './BotanicalShadow';
import { IdCardVisual } from './IdCardVisual';

export const ContactSection: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative min-h-screen w-full flex flex-col items-center justify-end pt-20 overflow-hidden"
    >
      {/* Subtle botanical shadow in top-right */}
      <BotanicalShadow className="absolute -top-6 -right-8 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px]" />

      {/* Spacer for the FloatingIdBadge on desktop so it sits cleanly above the blue footer band */}
      <div className="hidden lg:block flex-1 min-h-[420px]" aria-hidden="true" />

      {/* Mobile/Tablet Inline Flipped Badge */}
      <div className="lg:hidden mb-12 pt-12 px-6">
        <IdCardVisual isFlipped={true} showLanyard={true} />
      </div>

      {/* Royal Blue Footer Band with Smooth Wave Top Edge */}
      <div className="relative z-40 w-full">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block w-full h-12 sm:h-16 md:h-20 -mb-[1px]"
          aria-hidden="true"
        >
          <path
            d="M0 54C240 12 480 92 720 48C960 4 1200 76 1440 36V96H0V54Z"
            fill="#1D3C8A"
          />
        </svg>

        <div className="w-full bg-[#1D3C8A] text-[#F6F5F0] px-6 sm:px-10 md:px-16 pt-4 pb-10 sm:pb-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[54px] leading-[1.08] tracking-[-0.02em] text-[#F6F5F0]">
              {portfolioData.contact.headlinePrefix}{' '}
              <span className="italic text-white">{portfolioData.contact.headlineItalic}</span>
            </h2>

            <p className="mt-3 font-serif-editorial text-base sm:text-lg text-[#D7E0F4] max-w-lg mx-auto leading-relaxed">
              {portfolioData.contact.subtitle}
            </p>

            <div className="mt-7 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#A5B8E3]">
              {portfolioData.meta.footerTagline}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
