import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechIcon from './TechIcon';

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE_TOOLS = [
  'Laravel',
  'React.js',
  'PHP',
  'MySQL',
  'JavaScript',
  'Bootstrap',
  'HTML5',
];

const ROW_TWO_TOOLS = [
  'CSS3',
  'WordPress',
  'Git',
  'REST API',
  'Power BI',
  'Canva',
  'SEO',
];

function LogoTile({ name }) {
  return (
    <div
      data-cursor-hover="true"
      className="logo-tile group relative flex h-28 w-28 sm:h-32 sm:w-32 shrink-0 items-center justify-center rounded-3xl border border-ink-15 bg-paper/80 backdrop-blur-sm transition-transform duration-300 ease-out hover:-translate-y-1.5 hover:scale-105"
    >
      <div className="relative z-10 transition-transform duration-300 ease-out group-hover:scale-105">
        <TechIcon name={name} size={52} />
      </div>

      {/* Floating name pill only on hover */}
      <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-paper opacity-0 transition-all duration-300 group-hover:-bottom-2 group-hover:opacity-100">
        {name}
      </span>
    </div>
  );
}

export default function TechLogosShowcase() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tools-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative scroll-mt-24 overflow-hidden border-t border-ink-15 bg-paper py-20 md:py-28"
    >

      <div className="editorial-container relative z-10">
        <div>
          <span className="tools-reveal inline-block text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
            Core Toolkit
          </span>
          <h2 className="tools-reveal mt-3 font-display text-[clamp(2.4rem,6.5vw,5rem)] font-medium leading-[0.95] tracking-[0.02em] text-ink">
            Languages &amp; Tools
          </h2>
        </div>
      </div>

      {/* Dual Kinetic Big-Logo Marquee */}
      <div className="tools-reveal relative mt-14 space-y-6">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-28 bg-gradient-to-r from-[rgb(var(--c-paper))] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-28 bg-gradient-to-l from-[rgb(var(--c-paper))] to-transparent" />

        {/* Row 1: Leftward */}
        <div className="marquee-viewport overflow-hidden py-4">
          <div className="marquee-track marquee-left flex w-max gap-6">
            {[...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS, ...ROW_ONE_TOOLS].map((tool, idx) => (
              <LogoTile key={`r1-${tool}-${idx}`} name={tool} />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="marquee-viewport overflow-hidden py-4">
          <div className="marquee-track marquee-right flex w-max gap-6">
            {[...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS, ...ROW_TWO_TOOLS].map((tool, idx) => (
              <LogoTile key={`r2-${tool}-${idx}`} name={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
