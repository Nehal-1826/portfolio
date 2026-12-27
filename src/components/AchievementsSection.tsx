import React, { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const AchievementsSection: React.FC = () => {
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
              x: 140,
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
      id="achievements"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-center py-20 overflow-hidden"
    >
      {/* Parallel Background Watermark */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-serif-editorial italic text-[140px] md:text-[210px] text-[#1A1A1A]/[0.03] leading-none"
      >
        Milestones · Honors · Impact
      </div>

      <div className="relative z-10 text-center px-6 mb-10 sm:mb-14">
        <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
          {portfolioData.achievements.eyebrow}
        </div>
        <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[52px] text-[#1A1A1A] tracking-[-0.02em]">
          {portfolioData.achievements.titlePrefix}{' '}
          <span className="italic">{portfolioData.achievements.titleItalic}</span>
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="relative z-10 w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 sm:gap-7 px-6 sm:px-12 md:px-16 w-max will-change-transform"
        >
          {portfolioData.achievements.items.map((item) => (
            <article
              key={item.index}
              className="achievement-row group shrink-0 w-[82vw] sm:w-[390px] md:w-[420px] rounded-[22px] bg-[#EFECE5] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(26,26,26,0.1)] hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#8A8882]">
                    <Sparkles className="w-3.5 h-3.5 text-[#1D3C8A]" />
                    <span>MILESTONE {item.index}</span>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#8A8882]">
                    {item.year}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-[28px] leading-snug text-[#1A1A1A] group-hover:text-[#1D3C8A] transition-colors mb-2">
                  {item.title}
                </h3>

                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#6E6D68] mb-5">
                  {item.context}
                </div>
              </div>

              <p className="pt-5 border-t border-[#1A1A1A]/10 text-xs sm:text-sm leading-relaxed text-[#4A4945]">
                {item.story}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882]">
        ← Scroll to view milestones
      </div>
    </section>
  );
};
