import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { RIBBON_SHOTS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function RibbonGallery() {
  const sectionRef = useRef(null);
  const wordTopRef = useRef(null);
  const wordBottomRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordTopRef.current,
        { xPercent: -12 },
        {
          xPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      gsap.fromTo(
        wordBottomRef.current,
        { xPercent: 12 },
        {
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        }
      );

      gsap.from('.ribbon-card-anim', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.ribbon-grid-trigger',
          start: 'top 82%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((i) => (i + 1) % RIBBON_SHOTS.length);
      if (e.key === 'ArrowLeft')
        setSelectedIndex((i) => (i - 1 + RIBBON_SHOTS.length) % RIBBON_SHOTS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  const activeShot = selectedIndex !== null ? RIBBON_SHOTS[selectedIndex] : null;

  return (
    <section id="pitch" ref={sectionRef} className="scroll-mt-24 bg-paper py-16 md:py-24 overflow-hidden">
      {/* Editorial Pitch */}
      <div className="editorial-container pb-16 md:pb-24">
        <span className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
          The Standard
        </span>
        <h2 className="mt-3 max-w-4xl font-display text-[clamp(2.1rem,5.5vw,4.2rem)] font-bold leading-[1.02] tracking-[0.01em] text-ink">
          You need a high-performing web application that works as cleanly under the hood as it
          looks on screen.
        </h2>
      </div>

      {/* Kinetic Words + Ribbon Grid */}
      <div className="relative py-6">
        <div className="flex flex-col items-center gap-2 mb-10 text-center pointer-events-none select-none overflow-hidden">
          <div
            ref={wordTopRef}
            className="font-display text-[clamp(2.8rem,8.5vw,8rem)] font-medium uppercase leading-[0.85] tracking-[0.02em] text-ink/10 whitespace-nowrap"
          >
            LARAVEL • REACT.JS • MYSQL • PHP
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-muted">
            Design &amp; Engineering in Motion — Click any frame to inspect
          </p>
          <div
            ref={wordBottomRef}
            className="font-display text-[clamp(2.8rem,8.5vw,8rem)] font-medium uppercase leading-[0.85] tracking-[0.02em] text-ink/10 whitespace-nowrap"
          >
            FULL STACK • SEO • WORDPRESS • UI
          </div>
        </div>

        <div className="ribbon-grid-trigger editorial-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {RIBBON_SHOTS.map((shot, idx) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor-image="true"
              className="ribbon-card-anim group relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-ink/5 text-left"
            >
              <img
                src={shot.image}
                alt={shot.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-[#2dd4bf]">
                  {shot.category}
                </span>
                <p className="mt-1 font-display text-lg font-bold tracking-[0.02em]">
                  {shot.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="editorial-container mt-10 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-sm text-sm text-muted leading-relaxed">
            Every build combines clean database architecture, responsive frontend craft, and
            real-world deployment &amp; SEO readiness.
          </p>
          <a href="#work" data-cursor-hover="true" className="work-link">
            Explore Case Studies
            <span aria-hidden="true" className="work-link__arrow">
              →
            </span>
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeShot && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close preview"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 transition"
            >
              <X size={20} />
            </button>

            <div className="relative overflow-hidden rounded-xl bg-black shadow-2xl">
              <img
                src={activeShot.image}
                alt={activeShot.title}
                className="w-full aspect-[16/10] object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((i) => (i - 1 + RIBBON_SHOTS.length) % RIBBON_SHOTS.length)
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 transition"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((i) => (i + 1) % RIBBON_SHOTS.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85 transition"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#2dd4bf]">
                  {activeShot.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold">{activeShot.title}</h3>
                <p className="mt-1 text-sm text-white/70">{activeShot.caption}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                {selectedIndex + 1} / {RIBBON_SHOTS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
