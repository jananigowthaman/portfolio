import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EDUCATION } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edu-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });

      gsap.from('.edu-row', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.edu-list',
          start: 'top 82%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="scroll-mt-24 bg-paper text-ink py-24 md:py-32 border-t border-ink-15 overflow-hidden"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="edu-reveal inline-block text-[0.72rem] font-bold uppercase tracking-[0.22em] text-accent">
              Academics
            </span>
            <h2 className="edu-reveal mt-3 font-display text-[clamp(2.5rem,7vw,5.4rem)] font-medium leading-[0.94] tracking-[0.02em] text-ink">
              Education
            </h2>
          </div>
          <p className="edu-reveal max-w-sm text-sm text-muted leading-relaxed">
            Strong computer science fundamentals and consistent academic excellence.
          </p>
        </div>

        {/* Minimalist Editorial Hairline Rows */}
        <div className="edu-list mt-14 divide-y divide-ink/15 border-t border-b border-ink-15">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              data-cursor-hover="true"
              className="edu-row group relative py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline overflow-hidden"
            >
              {/* Sweeping accent hairline on hover */}
              <span className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100" />

              {/* Period */}
              <div className="lg:col-span-3">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                  {edu.period}
                </span>
              </div>

              {/* Degree & Institution */}
              <div className="lg:col-span-6 transition-transform duration-300 group-hover:translate-x-2">
                <h3 className="font-display text-2xl md:text-3xl font-medium tracking-[0.01em] text-ink">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm md:text-base text-muted">{edu.institution}</p>
              </div>

              {/* Score */}
              <div className="lg:col-span-3 lg:text-right">
                <span className="inline-block font-display text-lg md:text-xl font-bold tracking-[0.04em] text-accent">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
