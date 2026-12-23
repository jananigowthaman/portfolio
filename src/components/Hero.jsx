import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { HERO_CHIPS, PROFILE } from '../data/portfolio';
import TechIcon from './TechIcon';

export default function Hero({ ready }) {
  const sectionRef = useRef(null);
  const [activeLine, setActiveLine] = useState('top');

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
      });

      gsap.to('.hero-float-slow', {
        y: -16,
        rotation: 8,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.6,
      });

      gsap.to('.hero-spin-slow', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 md:pt-32 md:pb-20 overflow-hidden bg-paper"
    >
      {/* Minimal Primary Geometric Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Primary Radial Glows */}
        <div
          className="absolute -top-32 -right-32 h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--c-accent) / 0.14), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-36 -left-32 h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgb(var(--c-accent) / 0.10), transparent 70%)' }}
        />

        {/* Subtle Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(rgb(var(--c-accent) / 0.25) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse 70% 65% at 50% 48%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 65% at 50% 48%, #000 35%, transparent 100%)',
          }}
        />

        {/* Floating Minimal Ring (Top Right) */}
        <div
          className="hero-spin-slow hidden sm:block absolute right-[7%] top-[20%] h-28 w-28 md:h-40 md:w-40 rounded-full border border-dashed"
          style={{ borderColor: 'rgb(var(--c-accent) / 0.35)' }}
        />
        <div
          className="hero-float-slow hidden sm:block absolute right-[10%] top-[24%] h-14 w-14 md:h-20 md:w-20 rounded-full border-[1.5px]"
          style={{ borderColor: 'rgb(var(--c-accent) / 0.28)' }}
        />

        {/* Floating Rotated Rounded Square (Left) */}
        <div
          className="hero-float-slow hidden sm:block absolute left-[7%] top-[32%] h-14 w-14 md:h-20 md:w-20 rotate-12 rounded-2xl border-[1.5px]"
          style={{
            borderColor: 'rgb(var(--c-accent) / 0.32)',
            backgroundColor: 'rgb(var(--c-accent) / 0.04)',
          }}
        />

        {/* Minimal Accent Dots & Crosshair */}
        <div
          className="hero-float-slow absolute left-[16%] bottom-[22%] h-3 w-3 rounded-full"
          style={{ backgroundColor: 'rgb(var(--c-accent) / 0.55)' }}
        />
        <div
          className="hero-float-slow hidden md:block absolute right-[18%] bottom-[24%] h-4 w-4 rotate-45 rounded-sm border-[1.5px]"
          style={{ borderColor: 'rgb(var(--c-accent) / 0.45)' }}
        />
      </div>

      <div className="editorial-container relative z-10 flex flex-col items-center text-center">
        {/* Role & Location Pill */}
        <div className="hero-stagger inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-ink-15 bg-ink/[0.03] px-4 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span>{PROFILE.role}</span>
          <span className="text-muted">•</span>
          <span>{PROFILE.experienceYears} Yrs Exp</span>
          <span className="text-muted">•</span>
          <span className="inline-flex items-center gap-1 text-muted">
            <MapPin size={11} className="text-accent" />
            {PROFILE.location}
          </span>
        </div>

        <h1 className="sr-only">
          {PROFILE.name} — {PROFILE.role} in {PROFILE.location}
        </h1>

        {/* Name as Giant Outlined / Filled Display Typography */}
        <div className="mt-8 md:mt-10 select-none w-full">
          <div className="hero-stagger" onMouseEnter={() => setActiveLine('top')}>
            <span
              data-cursor-hover="true"
              className={`heading-xl block intro__link-outline ${
                activeLine === 'top' ? 'is--filled' : ''
              }`}
            >
              JANANI
            </span>
          </div>

          <div className="hero-stagger mt-2 md:mt-3" onMouseEnter={() => setActiveLine('bottom')}>
            <span
              data-cursor-hover="true"
              className={`heading-xl block intro__link-outline ${
                activeLine === 'bottom' ? 'is--filled' : ''
              }`}
            >
              GOWTHAMAN
            </span>
          </div>
        </div>

        {/* Clean Experience Description (without repeating tool names) */}
        <p className="hero-stagger mt-7 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
          <span className="font-semibold text-ink">{PROFILE.experienceYears} years</span> of
          experience crafting clean, responsive, and client-ready websites and web applications.
        </p>

        {/* Official Brand Logos Only */}
        <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3.5 max-w-2xl">
          {HERO_CHIPS.map((chip) => (
            <span
              key={chip.name}
              title={chip.name}
              aria-label={chip.name}
              data-cursor-hover="true"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-ink-15 bg-ink/[0.03] shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <TechIcon name={chip.name} size={24} />
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="hero-stagger mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href="#work" data-cursor-hover="true" className="cta">
            <span>View Selected Work</span>
            <ArrowDownRight size={16} />
          </a>
          <a
            href="/JananiGowthaman-Resume.pdf"
            download="JananiGowthaman-Resume.pdf"
            data-cursor-hover="true"
            className="cta is--ghost"
          >
            <Download size={16} />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Scroll Hairline */}
        <a
          href="#pitch"
          data-cursor-hover="true"
          className="mt-12 hidden md:flex flex-col items-center gap-2 opacity-75 hover:opacity-100 transition-opacity"
        >
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.24em] text-ink">
            Scroll
          </span>
          <span
            className="relative h-12 w-[1.5px] overflow-hidden"
            style={{ backgroundColor: 'rgb(var(--c-ink) / 0.28)' }}
          >
            <span className="absolute left-0 top-0 h-4 w-full bg-accent animate-bounce" />
          </span>
          <span className="h-2 w-2 rounded-full bg-accent" />
        </a>
      </div>
    </section>
  );
}
