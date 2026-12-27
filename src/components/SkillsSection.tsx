import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.15,
          invalidateOnRefresh: true,
          start: 'top top',
          end: () => `+=${Math.max(480, getDistance() * 0.9)}`,
        },
      });

      const parallaxTween = bgTextRef.current
        ? gsap.fromTo(
            bgTextRef.current,
            { x: -120 },
            {
              x: 160,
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
        tween.kill();
        parallaxTween?.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-center py-12 sm:py-16 overflow-hidden"
    >
      {/* Parallel Background Watermark */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-serif-editorial italic text-[140px] md:text-[210px] text-[#1A1A1A]/[0.03] leading-none"
      >
        Frontend · Backend · Agentic AI · Analytics · Platforms
      </div>

      {/* Centered Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6 mb-7 sm:mb-10">
        <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
          {portfolioData.skills.eyebrow}
        </div>
        <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[50px] text-[#1A1A1A] tracking-[-0.02em]">
          {portfolioData.skills.titlePrefix}{' '}
          <span className="italic">{portfolioData.skills.titleItalic}</span>
        </h2>
        <p className="mt-2 font-serif-editorial text-sm sm:text-base text-[#6E6D68] leading-relaxed">
          {portfolioData.skills.subtitle}
        </p>
      </div>

      {/* Horizontal Parallel Track */}
      <div className="relative z-10 w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 sm:gap-7 px-6 sm:px-12 md:px-16 w-max will-change-transform"
        >
          {portfolioData.skills.categories.map((cat) => (
            <div
              key={cat.index}
              style={{ backgroundColor: cat.bgColor }}
              className="skill-story-card group shrink-0 w-[82vw] sm:w-[370px] md:w-[400px] rounded-[22px] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 shadow-[0_14px_34px_-18px_rgba(26,26,26,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#8A8882]">
                    {cat.index} &nbsp; CHAPTER
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#1D3C8A]/70 group-hover:scale-125 transition-transform" />
                </div>

                <h3 className="font-serif-editorial text-3xl leading-[1.1] text-[#1A1A1A] mb-3">
                  <span className="block font-medium">{cat.titlePrefix}</span>
                  <span className="block italic font-light">{cat.titleItalic}</span>
                </h3>

                <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6D68] mb-7">
                  {cat.story}
                </p>
              </div>

              <div className="pt-5 border-t border-[#1A1A1A]/10 flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-[#FAF9F5]/85 border border-[#E2DFD7] font-mono-tech text-[10px] tracking-[0.06em] text-[#1A1A1A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882]">
        ← Scroll to explore skills
      </div>
    </section>
  );
};
