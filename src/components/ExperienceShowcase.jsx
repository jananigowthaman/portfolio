import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase, Calendar, MapPin, X } from 'lucide-react';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { EXPERIENCE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const WORKSTREAM_BI_ICONS = {
  'web-ecommerce-cms': 'bi-globe2',
  'backend-and-api': 'bi-hdd-stack',
  'deployment-and-maintenance': 'bi-rocket-takeoff',
  'analytics-and-seo': 'bi-graph-up-arrow',
  'marketing-and-design-creatives': 'bi-megaphone',
  'team-and-client-management': 'bi-people',
};

export default function ExperienceShowcase() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [selectedWorkstream, setSelectedWorkstream] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const primaryExp = EXPERIENCE[0];
  const workstreams = primaryExp?.workstreams ?? [];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.exp-header-anim', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.exp-timeline-wrap',
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.exp-timeline-card', {
        x: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '.exp-timeline-wrap',
          start: 'top 78%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selectedWorkstream) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWorkstream(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedWorkstream]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="scroll-mt-24 border-t border-ink-15 bg-paper py-20 md:py-28"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Sticky Role & Company Overview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="exp-header-anim inline-flex items-center gap-2.5 rounded-full border border-ink-15 bg-ink/[0.025] px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
                Experience
              </span>
            </div>

            <h2 className="exp-header-anim mt-5 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[0.01em] text-ink">
              {primaryExp.role}
            </h2>

            <div className="exp-header-anim mt-5 space-y-2.5 text-sm font-semibold text-ink/85">
              <p className="flex items-center gap-2.5">
                <Briefcase size={16} className="shrink-0 text-accent" />
                <span>{primaryExp.company}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted">
                <span className="inline-flex items-center gap-2">
                  <MapPin size={14} className="text-accent" />
                  {primaryExp.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar size={14} className="text-accent" />
                  {primaryExp.period}
                </span>
              </div>
            </div>

            <p className="exp-header-anim mt-6 text-sm md:text-base leading-relaxed text-muted">
              {primaryExp.summary}
            </p>

            <div className="exp-header-anim mt-8 flex flex-wrap items-center gap-5 pt-6 border-t border-ink-15">
              <a href="#work" data-cursor-hover="true" className="work-link">
                Explore Selected Work
                <span aria-hidden="true" className="work-link__arrow">
                  →
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Scroll-Animated Vertical Timeline + Clickable Cards */}
          <div className="exp-timeline-wrap relative lg:col-span-7 pl-8 sm:pl-12">
            {/* Static background rail */}
            <div className="absolute left-3 sm:left-4 top-3 bottom-3 w-px bg-ink/10" />

            {/* GSAP scroll-drawn progress rail */}
            <div
              ref={lineRef}
              className="absolute left-3 sm:left-4 top-3 bottom-3 w-0.5 origin-top bg-accent"
            />

            <div className="space-y-6">
              {workstreams.map((item, idx) => {
                const isHovered = hoveredIdx === idx;
                const biIconClass = WORKSTREAM_BI_ICONS[item.id] || 'bi-briefcase';
                return (
                  <div key={item.id} className="exp-timeline-card relative">
                    {/* Animated timeline node with Bootstrap Icon */}
                    <span
                      className={`absolute -left-8 sm:-left-12 top-7 flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                        isHovered
                          ? 'scale-110 border-accent bg-accent text-paper shadow-md'
                          : 'border-ink-15 bg-paper text-accent'
                      }`}
                    >
                      <i className={`bi ${biIconClass} text-sm leading-none`} aria-hidden="true" />
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedWorkstream(item)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      data-cursor-hover="true"
                      className="group w-full rounded-2xl border border-ink-15 bg-ink/[0.02] p-6 sm:p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-ink/[0.04] hover:shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                            {item.category}
                          </span>
                          <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-[0.01em] text-ink transition-colors group-hover:text-accent">
                            {item.title}
                          </h3>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-15 text-ink/70 transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-paper group-hover:rotate-45">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.summary}</p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-ink-15 bg-paper/60 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-ink/75"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Experience Detail Modal */}
      {selectedWorkstream && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedWorkstream(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-paper text-ink shadow-2xl border border-ink-15 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWorkstream(null)}
              aria-label="Close experience details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink/10 text-ink hover:bg-ink/20 transition"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
              <span>{selectedWorkstream.category}</span>
              <span className="text-muted">•</span>
              <span className="text-muted">{primaryExp.period}</span>
            </div>

            <h3 className="mt-2 pr-10 font-display text-3xl font-bold text-ink">
              {selectedWorkstream.title}
            </h3>

            <p className="mt-1 text-sm font-semibold text-muted">
              {primaryExp.role} at {primaryExp.company}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedWorkstream.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-ink/5 border border-ink-15 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="mt-6 space-y-3 border-t border-ink-15 pt-5">
              {selectedWorkstream.details.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
