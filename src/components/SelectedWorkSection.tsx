import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export const SelectedWorkSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const projects = portfolioData.projects;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.work-card');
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
          end: () => `+=${Math.max(640, getDistance() * 0.9)}`,
          onUpdate: (self) => {
            const idx = Math.min(
              cards.length - 1,
              Math.max(0, Math.round(self.progress * (cards.length - 1)))
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [projects.length]);

  const scrollToCard = (index: number) => {
    setActiveIndex(index);
    const el = trackRef.current?.children[index] as HTMLElement | undefined;
    if (el && window.innerWidth < 768) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="relative min-h-screen w-full flex flex-col justify-center py-10 sm:py-14 overflow-hidden"
      >
        {/* Centered Header */}
        <div className="text-center px-6 mb-6 sm:mb-8">
          <div className="font-serif-editorial text-xs sm:text-sm text-[#8A8882] tracking-wide mb-1">
            {portfolioData.projectsHeader.eyebrow}
          </div>
          <h2 className="font-serif-editorial font-light text-4xl sm:text-5xl md:text-[50px] text-[#1A1A1A] tracking-[-0.02em]">
            {portfolioData.projectsHeader.titlePrefix}{' '}
            <span className="italic">{portfolioData.projectsHeader.titleItalic}</span>
          </h2>
        </div>

        {/* Horizontal 3D Card Track */}
        <div className="relative w-full overflow-x-auto md:overflow-visible no-scrollbar">
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-7 px-6 sm:px-12 md:px-16 w-max will-change-transform"
          >
            {projects.map((project, index) => {
              const isActive = index === activeIndex;
              const showDetails = project.hasDetails !== false;
              return (
                <article
                  key={project.id}
                  onClick={() => {
                    if (showDetails) setSelectedProject(project);
                  }}
                  style={{
                    backgroundColor: project.bgColor,
                    color: project.textColor,
                  }}
                  className={`work-card group relative shrink-0 w-[84vw] sm:w-[490px] md:w-[540px] min-h-[340px] sm:h-[375px] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-500 shadow-[0_24px_60px_-20px_rgba(26,26,26,0.14)] ${
                    showDetails ? 'cursor-pointer' : 'cursor-default'
                  } ${isActive ? 'scale-100 opacity-100' : 'md:scale-[0.98] md:opacity-95'}`}
                >
                  {/* Top Row: Title & Metric */}
                  <div className="flex items-start justify-between gap-4 relative z-10">
                    <div>
                      <h3 className="font-sans text-base sm:text-lg font-medium tracking-tight">
                        {project.title}
                      </h3>
                      <p
                        className="font-mono-tech text-[10px] tracking-[0.12em] mt-0.5"
                        style={{ color: project.mutedColor }}
                      >
                        {project.category}, {project.year}
                      </p>
                    </div>
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.1em]"
                      style={{ color: project.mutedColor }}
                    >
                      {project.metricTag}
                    </span>
                  </div>

                  {/* Middle: Editorial Headline + Clear Project Explanation */}
                  <div className="relative z-10 my-auto py-3">
                    <p className="font-serif-editorial text-2xl sm:text-[26px] leading-[1.16] tracking-[-0.01em]">
                      {project.headlinePrefix}{' '}
                      <span className="italic font-light">{project.headlineItalic}</span>
                    </p>
                    <p
                      className="mt-2.5 text-xs sm:text-[13px] leading-relaxed line-clamp-3"
                      style={{ color: project.mutedColor }}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Row: Tech Stack, Demo Link & View Project CTA */}
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <div
                      className="font-mono-tech text-[10px] tracking-[0.06em] flex flex-wrap items-center gap-x-2 gap-y-1"
                      style={{ color: project.mutedColor }}
                    >
                      {project.techStack.map((tech, tIdx) => (
                        <React.Fragment key={tech}>
                          <span>{tech}</span>
                          {tIdx < project.techStack.length - 1 && <span>·</span>}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-mono-tech uppercase tracking-[0.08em] border transition-colors ${
                            project.isDark
                              ? 'border-white/30 text-white hover:bg-white/15'
                              : 'border-[#1A1A1A]/20 text-[#1A1A1A] hover:border-[#1D3C8A] hover:text-[#1D3C8A]'
                          }`}
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}

                      {showDetails && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="inline-flex items-center gap-2 text-xs font-medium shrink-0 cursor-pointer"
                        >
                          <span className="group-hover:underline underline-offset-4">
                            Details
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5 ${
                              project.isDark
                                ? 'bg-white text-[#1D3C8A]'
                                : 'bg-[#1D3C8A] text-white'
                            }`}
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Giant Cropped Watermark Typography */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-7 left-5 right-5 font-sans font-bold text-[72px] sm:text-[98px] leading-none tracking-tighter uppercase opacity-[0.06] truncate"
                  >
                    {project.watermarkText}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Indicator: Scroll to turn & dots */}
        <div className="mt-6 flex flex-col items-center gap-2.5 px-6">
          <div className="flex items-center gap-3 text-[#8A8882]">
            <button
              onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
              className="md:hidden p-1 hover:text-[#1A1A1A]"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase">
              ← Scroll to turn
            </span>
            <button
              onClick={() => scrollToCard(Math.min(projects.length - 1, activeIndex + 1))}
              className="md:hidden p-1 hover:text-[#1A1A1A]"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => scrollToCard(idx)}
                aria-label={`Go to ${p.title}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex ? 'w-5 bg-[#1D3C8A]' : 'w-1.5 bg-[#C5C2B8]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};
