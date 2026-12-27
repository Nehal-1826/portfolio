import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { BotanicalShadow } from './BotanicalShadow';
import { IdCardVisual } from './IdCardVisual';

export const ContactSection: React.FC = () => {
  return (
    <footer
      id="contact"
      className="relative min-h-screen w-full flex flex-col items-center justify-end px-6 sm:px-10 md:px-16 pt-20 pb-10 sm:pb-12 overflow-hidden"
    >
      {/* Subtle botanical shadow in top-right */}
      <BotanicalShadow className="absolute -top-6 -right-8 w-[320px] sm:w-[420px] h-[320px] sm:h-[420px]" />

      {/* Spacer for the FloatingIdBadge on desktop so it sits cleanly above the headline */}
      <div className="hidden lg:block flex-1 min-h-[430px]" aria-hidden="true" />

      {/* Mobile/Tablet Inline Flipped Badge */}
      <div className="lg:hidden mb-14 pt-12">
        <IdCardVisual isFlipped={true} showLanyard={true} />
      </div>

      {/* Centered Editorial Headline */}
      <div className="relative z-40 text-center max-w-2xl mx-auto">
        <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[54px] leading-[1.08] tracking-[-0.02em] text-[#1A1A1A]">
          {portfolioData.contact.headlinePrefix}{' '}
          <span className="italic text-[#1D3C8A]">{portfolioData.contact.headlineItalic}</span>
        </h2>

        <p className="mt-3 font-serif-editorial text-base sm:text-lg text-[#6E6D68] max-w-lg mx-auto leading-relaxed">
          {portfolioData.contact.subtitle}
        </p>

        <div className="mt-7 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-[#9B9890]">
          {portfolioData.meta.footerTagline}
        </div>
      </div>
    </footer>
  );
};
