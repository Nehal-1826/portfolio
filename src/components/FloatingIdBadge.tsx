import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IdCardVisual } from './IdCardVisual';

gsap.registerPlugin(ScrollTrigger);

interface FloatingIdBadgeProps {
  ready: boolean;
}

export const FloatingIdBadge: React.FC<FloatingIdBadgeProps> = ({ ready }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  // Initial drop-in pendulum swing after preloader finishes
  useEffect(() => {
    if (!ready || !wrapperRef.current || !swingRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapperRef.current,
        { y: -420, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.25,
          ease: 'elastic.out(1, 0.72)',
        }
      );

      gsap.fromTo(
        swingRef.current,
        { rotation: -9 },
        {
          rotation: 0,
          duration: 1.6,
          ease: 'elastic.out(1.1, 0.45)',
        }
      );
    });

    return () => ctx.revert();
  }, [ready]);

  // GPU-composited scroll-driven trajectory across Hero -> About -> Work -> Contact
  useEffect(() => {
    if (!ready || !wrapperRef.current || !swingRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const el = wrapperRef.current!;
      const swing = swingRef.current!;

      // Anchor at viewport center; all motion uses GPU transforms (x, y)
      gsap.set(el, {
        left: '50%',
        top: '50%',
        xPercent: -50,
        yPercent: -50,
        x: () => window.innerWidth * 0.23,
        y: 0,
      });

      // Velocity-reactive pendulum tilt
      const quickRotate = gsap.quickTo(swing, 'rotation', {
        duration: 0.65,
        ease: 'power3.out',
      });

      const velocityTracker = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const vel = self.getVelocity();
          const clamped = gsap.utils.clamp(-10, 10, vel / 260);
          quickRotate(clamped);
        },
      });

      // 1. Hero -> About (Identity Check): pendulum arc swing from right (+23vw) to left (-22vw)
      const tlAbout = gsap.timeline({
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'top 15%',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      });

      tlAbout
        .fromTo(
          el,
          { x: () => window.innerWidth * 0.23, y: 0 },
          {
            x: () => -window.innerWidth * 0.22,
            y: () => window.innerHeight * 0.02,
            ease: 'power2.inOut',
            immediateRender: false,
          },
          0
        )
        .fromTo(
          swing,
          { rotation: 0 },
          { rotation: 16, duration: 0.45, ease: 'power1.out', immediateRender: false },
          0
        )
        .to(swing, { rotation: -4, duration: 0.3, ease: 'power1.inOut' }, 0.45)
        .to(swing, { rotation: 0, duration: 0.25, ease: 'power2.out' }, 0.75);

      // 2. About -> Skills & Projects: swing back across to the right (+20vw) then lift upward off-screen
      const tlWork = gsap.timeline({
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 95%',
          end: 'top 25%',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      });

      tlWork
        .fromTo(
          el,
          { x: () => -window.innerWidth * 0.22, y: () => window.innerHeight * 0.02, scale: 1 },
          {
            x: () => window.innerWidth * 0.2,
            y: () => -window.innerHeight * 0.08,
            duration: 0.55,
            ease: 'power1.inOut',
            immediateRender: false,
          },
          0
        )
        .to(
          el,
          {
            x: () => window.innerWidth * 0.22,
            y: () => -window.innerHeight * 0.95,
            duration: 0.45,
            ease: 'power2.in',
          },
          0.55
        )
        .fromTo(
          swing,
          { rotation: 0 },
          { rotation: -14, duration: 0.4, ease: 'power1.out', immediateRender: false },
          0
        )
        .to(swing, { rotation: 0, duration: 0.4, ease: 'power2.out' }, 0.4);

      // 3. Contact section: drop smoothly into center and flip 180deg to show back face
      ScrollTrigger.create({
        trigger: '#contact',
        start: 'top 62%',
        end: 'bottom bottom',
        onEnter: () => setIsFlipped(true),
        onLeaveBack: () => setIsFlipped(false),
      });

      const tlContact = gsap.timeline({
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 90%',
          end: 'top 20%',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      tlContact.fromTo(
        el,
        {
          x: 0,
          y: () => -window.innerHeight * 0.95,
          scale: 1,
        },
        {
          x: 0,
          y: () => -window.innerHeight * 0.21,
          scale: () => (window.innerHeight < 820 ? 0.86 : 0.94),
          ease: 'power2.out',
          immediateRender: false,
        }
      );

      return () => {
        velocityTracker.kill();
        tlAbout.kill();
        tlWork.kill();
        tlContact.kill();
      };
    });

    return () => mm.revert();
  }, [ready]);

  // Subtle interactive mouse tilt on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!swingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(swingRef.current, {
      rotateY: relX * 14,
      rotateX: -relY * 10,
      rotation: relX * 4,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!swingRef.current) return;
    gsap.to(swingRef.current, {
      rotateY: 0,
      rotateX: 0,
      rotation: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="hidden lg:block fixed z-30 pointer-events-auto cursor-grab active:cursor-grabbing"
      style={{ transformOrigin: 'top center' }}
    >
      <div ref={swingRef} style={{ transformOrigin: 'top center', perspective: '1000px' }}>
        <IdCardVisual isFlipped={isFlipped} showLanyard={true} />
      </div>
    </div>
  );
};
