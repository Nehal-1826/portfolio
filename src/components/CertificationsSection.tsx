import React, { useEffect, useRef } from 'react';
import { Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const CertificationsSection: React.FC = () => {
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
            { x: 140 },
            {
              x: -140,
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
      id="certifications"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-center py-20 overflow-hidden"
    >
      {/* Parallel Background Watermark */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap font-serif-editorial italic text-[140px] md:text-[210px] text-[#1D3C8A]/[0.03] leading-none"
      >
        Verified · Credentials · Mastery
      </div>

      <div className="relative z-10 text-center px-6 mb-10 sm:mb-14">
        <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
          {portfolioData.certifications.eyebrow}
        </div>
        <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[52px] text-[#1A1A1A] tracking-[-0.02em]">
          {portfolioData.certifications.titlePrefix}{' '}
          <span className="italic">{portfolioData.certifications.titleItalic}</span>
        </h2>
      </div>

      {/* Horizontal Scroll Track */}
      <div className="relative z-10 w-full overflow-x-auto md:overflow-visible no-scrollbar">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 sm:gap-7 px-6 sm:px-12 md:px-16 w-max will-change-transform"
        >
          {portfolioData.certifications.items.map((cert) => (
            <article
              key={cert.id}
              className="cert-plaque-card shrink-0 w-[82vw] sm:w-[370px] md:w-[400px] rounded-[20px] bg-[#FAF9F5] border border-[#E2DFD7] p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_34px_-16px_rgba(26,26,26,0.09)] hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-full border border-dashed border-[#C5C2B8] flex items-center justify-center text-[#1D3C8A]">
                    <Award className="w-4 h-4" />
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#8A8882]">
                    {cert.year}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl sm:text-[26px] leading-snug text-[#1A1A1A] mb-1.5">
                  {cert.title}
                </h3>
                <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#1D3C8A] mb-4">
                  {cert.issuer}
                </div>

                <p className="text-xs sm:text-[13px] leading-relaxed text-[#6E6D68]">
                  {cert.story}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-[#EAE7DF] flex items-center justify-between font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#8A8882]">
                <span>VERIFIED CREDENTIAL</span>
                <span>{cert.credentialId}</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#8A8882]">
        ← Scroll to view credentials
      </div>
    </section>
  );
};
