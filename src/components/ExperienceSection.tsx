import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const overflow = track.scrollWidth - window.innerWidth + 48;

      const tween =
        overflow > 0
          ? gsap.to(track, {
              x: () => -overflow,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                pin: true,
                scrub: 1.15,
                invalidateOnRefresh: true,
                start: 'top top',
                end: () => `+=${Math.max(420, overflow * 0.9)}`,
              },
            })
          : null;

      const railTween = railRef.current
        ? gsap.fromTo(
            railRef.current,
            { scaleX: 0.2, transformOrigin: 'left center' },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                scrub: 1.15,
                invalidateOnRefresh: true,
                start: 'top bottom',
                end: 'bottom top',
              },
            }
          )
        : null;

      return () => {
        tween?.kill();
        railTween?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-[85vh] w-full flex flex-col justify-center py-20 overflow-hidden"
    >
      <div className="relative z-10 text-center px-6 mb-10 sm:mb-12">
        <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
          {portfolioData.experience.eyebrow}
        </div>
        <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl text-[#1A1A1A] tracking-[-0.02em]">
          {portfolioData.experience.titlePrefix}{' '}
          <span className="italic">{portfolioData.experience.titleItalic}</span>
        </h2>
      </div>

      {/* Horizontal Timeline Rail */}
      <div className="relative w-full mb-4 px-6 sm:px-[14vw] md:px-[20vw]">
        <div className="h-[1px] w-full bg-[#E2DFD7] relative overflow-hidden">
          <div ref={railRef} className="h-full w-full bg-[#1D3C8A]/50" />
        </div>
      </div>

      {/* Compact Horizontal Experience Logbook */}
      <div className="relative z-10 w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className={`flex items-stretch gap-6 sm:gap-8 px-6 sm:px-12 md:px-16 will-change-transform ${
            portfolioData.experience.items.length === 1 ? 'justify-center w-full' : 'w-max'
          }`}
        >
          {portfolioData.experience.items.map((exp, idx) => (
            <article
              key={`${exp.organization}-${idx}`}
              className="experience-entry relative shrink-0 w-[82vw] sm:w-[440px] md:w-[500px] rounded-[18px] bg-[#FAF9F5] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_28px_-16px_rgba(26,26,26,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      idx === 0 ? 'bg-[#1D3C8A]' : 'bg-[#9B9890]'
                    }`}
                  />
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#8A8882]">
                    {exp.duration} · {exp.location}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-[26px] text-[#1A1A1A] mb-3">
                  {exp.role}{' '}
                  <span className="italic text-[#6E6D68] font-light">
                    @ {exp.organization}
                  </span>
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-[#6E6D68] mb-5">
                  {exp.story}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EAE7DF] flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full bg-[#EFECE5] font-mono-tech text-[9.5px] tracking-[0.06em] text-[#4A4945]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882]">
        ← Scroll through timeline
      </div>
    </section>
  );
};
