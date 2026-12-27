import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-folder-card', {
        y: 40,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 72%',
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-10 md:px-16"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
            {portfolioData.process.eyebrow}
          </div>
          <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[54px] text-[#1A1A1A] tracking-[-0.02em]">
            {portfolioData.process.titlePrefix}{' '}
            <span className="italic">{portfolioData.process.titleItalic}</span>
          </h2>
        </div>

        {/* 4-Column Folder-Tab Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5">
          {portfolioData.process.steps.map((step) => (
            <div key={step.stepLabel} className="process-folder-card group relative pt-7">
              {/* Manila Folder Top-Left Tab */}
              <div
                style={{ backgroundColor: step.bgColor }}
                className="absolute top-0 left-0 h-8 px-4 rounded-t-xl border-t border-l border-r border-[#E2DFD7] flex items-center"
              >
                <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#6E6D68]">
                  {step.stepLabel}
                </span>
              </div>

              {/* Card Body */}
              <div
                style={{ backgroundColor: step.bgColor }}
                className="relative h-full min-h-[270px] rounded-b-[18px] rounded-tr-[18px] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1.5 shadow-[0_12px_32px_-16px_rgba(26,26,26,0.1)]"
              >
                <div>
                  <h3 className="font-serif-editorial text-3xl leading-[1.08] text-[#1A1A1A] mb-4">
                    <span className="block font-medium">{step.titlePrefix}</span>
                    <span className="block italic font-light">{step.titleItalic}</span>
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6D68]">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Tags */}
                <div className="pt-5 mt-6 border-t border-[#1A1A1A]/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tech text-[10px] text-[#6E6D68]">
                  {step.tags.map((tag, idx) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {idx < step.tags.length - 1 && <span className="opacity-40">·</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
