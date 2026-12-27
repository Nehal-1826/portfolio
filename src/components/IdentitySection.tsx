import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { portfolioData } from '../data/portfolioData';
import { IdCardVisual } from './IdCardVisual';

gsap.registerPlugin(ScrollTrigger);

export const IdentitySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scanPercent, setScanPercent] = useState(0);
  const [fieldsRevealed, setFieldsRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      ScrollTrigger.create({
        trigger: el,
        start: 'top 60%',
        onEnter: () => {
          setFieldsRevealed(true);
          gsap.to(counter, {
            val: 100,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => setScanPercent(Math.round(counter.val)),
          });
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo('#skills', true, 'top top');
    } else {
      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-10 md:px-16 py-24"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Scanner Frame (where the FloatingIdBadge settles on desktop) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div
            id="identity-scanner-frame"
            className="relative w-[320px] sm:w-[336px] h-[464px] sm:h-[476px] flex items-center justify-center"
          >
            {/* Top Scanner Labels */}
            <div className="absolute top-0 left-0 right-0 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#8A8882]">
              <span>IDENTITY CHECK</span>
              <span>{portfolioData.meta.passNumber}</span>
            </div>

            {/* Scanner Corner Brackets */}
            <div className="absolute top-6 left-0 w-4 h-4 border-t border-l border-[#C5C2B8]" />
            <div className="absolute top-6 right-0 w-4 h-4 border-t border-r border-[#C5C2B8]" />
            <div className="absolute bottom-6 left-0 w-4 h-4 border-b border-l border-[#C5C2B8]" />
            <div className="absolute bottom-6 right-0 w-4 h-4 border-b border-r border-[#C5C2B8]" />

            {/* Mobile/Tablet Inline Badge */}
            <div className="lg:hidden">
              <IdCardVisual isFlipped={false} showLanyard={false} />
            </div>

            {/* Sweeping Laser Scan Line */}
            <div className="pointer-events-none absolute left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#1D3C8A]/70 to-transparent shadow-[0_0_12px_rgba(29,60,138,0.45)] z-40 animate-scan-sweep" />

            {/* Bottom Scanner Labels */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#8A8882]">
              <span>{scanPercent < 100 ? 'READING' : 'VERIFIED'}</span>
              <span>{String(scanPercent).padStart(3, '0')}%</span>
            </div>
          </div>
        </div>

        {/* Right Column: 2x3 Metadata Grid + Verified Bio */}
        <div className="lg:col-span-7 lg:pl-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 border-b border-[#E5E2DA] pb-8">
            {portfolioData.identity.fields.map((field, idx) => (
              <div
                key={field.index}
                className="transition-all duration-700"
                style={{
                  opacity: fieldsRevealed ? 1 : 0,
                  transform: fieldsRevealed ? 'translateY(0)' : 'translateY(14px)',
                  transitionDelay: `${idx * 150}ms`,
                }}
              >
                <div className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-[#8A8882] mb-1.5">
                  {field.index} &nbsp; {field.label}
                </div>
                <div className="font-serif-editorial text-xl sm:text-2xl text-[#1A1A1A]">
                  {field.value}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Statement & Stamp */}
          <div
            className="pt-8 flex items-end justify-between gap-6 transition-all duration-700 delay-500"
            style={{
              opacity: fieldsRevealed ? 1 : 0,
              transform: fieldsRevealed ? 'translateY(0)' : 'translateY(14px)',
            }}
          >
            <div className="max-w-lg">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D3C8A]" />
                <h2 className="font-serif-editorial text-2xl sm:text-3xl text-[#1A1A1A]">
                  {portfolioData.identity.verifiedPrefix}{' '}
                  <span className="italic">{portfolioData.identity.verifiedItalic}</span>
                </h2>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed text-[#6E6D68]">
                {portfolioData.identity.bio}
              </p>

              <button
                onClick={scrollToWork}
                className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#1D3C8A] border-b border-[#1A1A1A]/30 hover:border-[#1D3C8A] pb-1 transition-colors cursor-pointer"
              >
                <span>{portfolioData.identity.ctaLabel}</span>
                <ArrowDown className="w-3 h-3" />
              </button>
            </div>

            {/* Circular Verified Seal */}
            <div className="hidden sm:flex shrink-0 w-16 h-16 rounded-full border border-[#C5C2B8] items-center justify-center relative">
              <div className="w-12 h-12 rounded-full border border-dashed border-[#C5C2B8] flex items-center justify-center text-[#6E6D68]">
                <Check className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
