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

  // Unified drop-in + GPU-composited scroll-driven trajectory
  useEffect(() => {
    if (!ready || !wrapperRef.current || !swingRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const el = wrapperRef.current!;
      const swing = swingRef.current!;

      // Place off-screen top-right immediately before dropping in (never top-left)
      gsap.set(el, {
        left: '50%',
        top: '50%',
        xPercent: -50,
        yPercent: -50,
        x: () => window.innerWidth * 0.23,
        y: () => -window.innerHeight * 0.9,
        opacity: 1,
        scale: 1,
      });

      // Drop-in from top-right with lanyard pendulum swing
      const dropTween = gsap.to(el, {
        y: 0,
        duration: 1.15,
        ease: 'elastic.out(1, 0.78)',
      });

      const swingDropTween = gsap.fromTo(
        swing,
        { rotation: -8 },
        {
          rotation: 0,
          duration: 1.5,
          ease: 'elastic.out(1.1, 0.45)',
        }
      );

      // Velocity-reactive pendulum tilt during scroll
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

      const getScannerX = () => {
        const frame = document.getElementById('identity-scanner-frame');
        if (!frame) return -window.innerWidth * 0.25;
        const rect = frame.getBoundingClientRect();
        return rect.left + rect.width / 2 - window.innerWidth / 2;
      };

      // 1. Hero -> About (Identity Check): pendulum arc swing from right (+23vw) to exact scanner frame center
      const tlAbout = gsap.timeline({
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'top top',
          scrub: 1.15,
          invalidateOnRefresh: true,
        },
      });

      tlAbout
        .fromTo(
          el,
          { x: () => window.innerWidth * 0.23, y: 0 },
          {
            x: () => getScannerX(),
            y: 0,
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
          { x: () => getScannerX(), y: 0, scale: 1 },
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

      // 3. Contact section: drop in showing FRONT face for ~1.1s, then flip 180deg to BACK face
      let flipDelay: gsap.core.Tween | null = null;

      const flipTrigger = ScrollTrigger.create({
        trigger: '#contact',
        start: 'top 52%',
        end: 'bottom bottom',
        onEnter: () => {
          flipDelay?.kill();
          setIsFlipped(false);
          flipDelay = gsap.delayedCall(1.1, () => setIsFlipped(true));
        },
        onLeaveBack: () => {
          flipDelay?.kill();
          setIsFlipped(false);
        },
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
        dropTween.kill();
        swingDropTween.kill();
        velocityTracker.kill();
        flipDelay?.kill();
        flipTrigger.kill();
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
      className="hidden lg:block fixed left-1/2 top-1/2 z-30 pointer-events-auto cursor-grab active:cursor-grabbing"
      style={{
        transformOrigin: 'top center',
        opacity: 0,
        transform: 'translate(calc(-50% + 23vw), -150%)',
      }}
    >
      <div ref={swingRef} style={{ transformOrigin: 'top center', perspective: '1000px' }}>
        <IdCardVisual isFlipped={isFlipped} showLanyard={true} />
      </div>
    </div>
  );
};
