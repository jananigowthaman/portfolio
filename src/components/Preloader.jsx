import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [done, setDone] = useState(false);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
      )
        .to(badgeRef.current, { opacity: 0, scale: 1.08, duration: 0.3, delay: 0.35, ease: 'power2.in' })
        .to(
          leftRef.current,
          { xPercent: -100, yPercent: -100, duration: 0.9, ease: 'expo.inOut' },
          '-=0.1'
        )
        .to(
          rightRef.current,
          { xPercent: 100, yPercent: 100, duration: 0.9, ease: 'expo.inOut' },
          '<'
        );
    });

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div className="loader-curtain" aria-hidden="true">
      <div ref={leftRef} className="panel panel-left" />
      <div ref={rightRef} className="panel panel-right" />
      <div
        ref={badgeRef}
        className="fixed inset-0 z-[10000] flex flex-col items-center justify-center pointer-events-none text-paper"
      >
        <span className="font-display text-5xl md:text-7xl font-black tracking-[0.06em]">
          JG<span className="text-accent">.</span>
        </span>
        <span className="mt-2 text-[0.68rem] font-bold uppercase tracking-[0.26em] opacity-70">
          Janani Gowthaman
        </span>
      </div>
    </div>
  );
}
