import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function AboutAndExperience() {
  const containerRef = useRef(null);
  const marqueeRef = useRef(null);
  const statExpRef = useRef(null);
  const statCgpaRef = useRef(null);
  const statHscRef = useRef(null);
  const statSslcRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-word', {
        y: 50,
        opacity: 0,
        rotateX: -35,
        duration: 0.9,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 78%',
        },
      });

      gsap.to('.about-orb-1', {
        x: 45,
        y: -30,
        scale: 1.15,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.about-orb-2', {
        x: -40,
        y: 35,
        scale: 1.2,
        duration: 6.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.about-spin-slow', {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: 'none',
      });
      gsap.to('.about-float-shape', {
        y: -14,
        rotation: 10,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 18,
          repeat: -1,
          ease: 'none',
        });
      }

      const animateCounter = (el, endVal, decimals, suffix) => {
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: endVal,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      };

      animateCounter(statExpRef.current, 2, 0, '+');
      animateCounter(statCgpaRef.current, 8.63, 2, '');
      animateCounter(statHscRef.current, 91.1, 1, '%');
      animateCounter(statSslcRef.current, 86, 0, '%');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="bg-onyx text-snow overflow-hidden">
      {/* About Section — Dark + #0D9185 Only, Animated Quote & Facts */}
      <section id="about" className="relative scroll-mt-24 py-24 md:py-32 overflow-hidden">
        {/* Animated #0D9185 Minimal Shapes & Ambient Glows */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div
            className="about-orb-1 absolute -top-24 right-[10%] h-80 w-80 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(13,145,133,0.22), transparent 70%)' }}
          />
          <div
            className="about-orb-2 absolute -bottom-24 left-[8%] h-96 w-96 rounded-full blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(13,145,133,0.16), transparent 70%)' }}
          />

          {/* Subtle Dot Grid */}
          <div
            className="absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage: 'radial-gradient(rgba(13,145,133,0.35) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
              maskImage: 'radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)',
            }}
          />

          {/* Minimal #0D9185 Geometric Shapes */}
          <div
            className="about-spin-slow hidden sm:block absolute right-[6%] top-[14%] h-28 w-28 md:h-36 md:w-36 rounded-full border border-dashed"
            style={{ borderColor: 'rgba(13,145,133,0.35)' }}
          />
          <div
            className="about-float-shape hidden sm:block absolute right-[9%] top-[19%] h-14 w-14 rounded-full border-[1.5px]"
            style={{ borderColor: 'rgba(13,145,133,0.28)' }}
          />
          <div
            className="about-float-shape hidden sm:block absolute left-[5%] bottom-[16%] h-14 w-14 rotate-12 rounded-2xl border-[1.5px]"
            style={{
              borderColor: 'rgba(13,145,133,0.32)',
              backgroundColor: 'rgba(13,145,133,0.05)',
            }}
          />
          <div
            className="about-float-shape absolute left-[18%] top-[18%] h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: 'rgba(13,145,133,0.65)' }}
          />
          <div
            className="about-float-shape hidden md:block absolute right-[18%] bottom-[14%] h-4 w-4 rotate-45 rounded-sm border-[1.5px]"
            style={{ borderColor: 'rgba(13,145,133,0.45)' }}
          />
        </div>

        <div className="editorial-container relative z-10">
          {/* Header & Bio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7">
              <span className="about-word inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-[#0D9185]">
                <span className="h-2 w-2 rounded-full bg-[#0D9185] animate-ping" />
                About Me
              </span>

              <h2 className="mt-4 font-display text-[clamp(2.8rem,7.2vw,5.8rem)] font-medium leading-[0.92] tracking-[0.02em]">
                <span className="about-word inline-block">I architect it,</span>
                <br />
                <span className="about-word inline-block mr-3">then I</span>
                <span className="about-word inline-block text-[#0D9185]">build it.</span>
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="about-word text-base sm:text-lg leading-relaxed text-snow/80 font-light">
                {PROFILE.summary}
              </p>
            </div>
          </div>

          {/* Animated Kinetic Marquee Strip */}
          <div className="my-14 overflow-hidden border-y border-white/10 py-4 select-none">
            <div ref={marqueeRef} className="flex w-max whitespace-nowrap">
              {[0, 1].map((dup) => (
                <span
                  key={dup}
                  className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[0.18em] text-snow/25 pr-10"
                >
                  FULL STACK <span className="text-[#0D9185]">•</span> LARAVEL{' '}
                  <span className="text-[#0D9185]">•</span> REACT.JS{' '}
                  <span className="text-[#0D9185]">•</span> MYSQL{' '}
                  <span className="text-[#0D9185]">•</span> PHP{' '}
                  <span className="text-[#0D9185]">•</span> REST API{' '}
                  <span className="text-[#0D9185]">•</span> SEO{' '}
                  <span className="text-[#0D9185]">•</span>
                </span>
              ))}
            </div>
          </div>

          {/* Animated Counting Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#0D9185] hover:-translate-y-1">
              <span
                ref={statExpRef}
                className="font-display text-4xl md:text-5xl font-bold text-[#0D9185] tabular-nums"
              >
                2+
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-snow/55">
                Years Experience
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#0D9185] hover:-translate-y-1">
              <span
                ref={statCgpaRef}
                className="font-display text-4xl md:text-5xl font-bold text-[#0D9185] tabular-nums"
              >
                8.63
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-snow/55">
                B.E. CSE CGPA
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#0D9185] hover:-translate-y-1">
              <span
                ref={statHscRef}
                className="font-display text-4xl md:text-5xl font-bold text-[#0D9185] tabular-nums"
              >
                91.1%
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-snow/55">
                Higher Secondary Score
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-[#0D9185] hover:-translate-y-1">
              <span
                ref={statSslcRef}
                className="font-display text-4xl md:text-5xl font-bold text-[#0D9185] tabular-nums"
              >
                86%
              </span>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.18em] text-snow/55">
                SSLC Score
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
