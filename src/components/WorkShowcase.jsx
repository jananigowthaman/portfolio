import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Layers, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { GithubIcon } from './TechIcon';

gsap.registerPlugin(ScrollTrigger);

export default function WorkShowcase({ onOpenContact }) {
  const sectionRef = useRef(null);
  const rowRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedProject = selectedIndex !== null ? PROJECTS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((i) => (i + 1) % PROJECTS.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 992px)', () => {
      const row = rowRef.current;
      const section = sectionRef.current;
      if (!row || !section) return;

      const getScrollAmount = () => -(row.scrollWidth - window.innerWidth);

      gsap.to(row, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(row.scrollWidth - window.innerWidth, 600)}`,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="work bg-paper scroll-mt-24 overflow-hidden">
      <div className="lg:h-screen lg:min-h-[36rem] w-full">
        <div
          ref={rowRef}
          className="flex flex-col lg:flex-row lg:w-max lg:h-full will-change-transform"
        >
          {/* Title Panel */}
          <header className="flex flex-col items-center justify-center text-center px-6 py-16 lg:py-0 lg:w-[46vw] lg:h-full lg:px-12 shrink-0">
            <span className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Selected Work
            </span>
            <h2 className="font-display text-[clamp(2.6rem,5.2vw,5.2rem)] font-medium leading-[0.96] tracking-[0.02em] text-ink">
              Client-ready
              <br />
              builds &amp; apps
            </h2>
            <p className="mt-5 max-w-sm text-sm text-muted">
              From email outreach platforms to full-featured Laravel e-commerce stores and React
              interfaces.
            </p>
            <a href="#services" data-cursor-hover="true" className="work-link mt-8">
              What I Do
              <span aria-hidden="true" className="work-link__arrow">
                →
              </span>
            </a>
          </header>

          {/* Project Cards */}
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="relative flex items-center justify-center px-6 py-12 lg:py-0 lg:w-[44vw] lg:h-full lg:px-10 shrink-0 border-t border-ink-15 lg:border-t-0"
            >
              {/* Vertical Divider Line on Desktop */}
              <div
                className="hidden lg:block absolute left-0 top-0 bottom-0 w-px"
                style={{ backgroundColor: 'rgb(var(--c-ink) / 0.15)' }}
              />

              <div className="group w-full max-w-xl">
                <div className="mb-3 flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
                  <span>Project {project.number}</span>
                  <span>{project.year}</span>
                </div>

                <div
                  onClick={() => setSelectedIndex(idx)}
                  data-cursor-image="true"
                  className="aspect-[670/440] w-full overflow-hidden rounded-xl bg-ink/5 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="work-shot"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ink-15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-ink/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <h3
                    onClick={() => setSelectedIndex(idx)}
                    className="cursor-pointer font-display text-2xl lg:text-3xl font-medium tracking-[0.02em] text-ink transition-colors hover:text-accent"
                  >
                    {project.title}
                  </h3>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover="true"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink-15 bg-ink/[0.03] px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink/80 transition-colors hover:border-accent hover:text-accent"
                    >
                      <GithubIcon size={13} />
                      <span>GitHub</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>

                <div className="mt-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <p className="max-w-sm text-sm leading-relaxed text-muted">{project.blurb}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    data-cursor-hover="true"
                    className="work-link shrink-0"
                  >
                    View Details
                    <span aria-hidden="true" className="work-link__arrow">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* End Panel */}
          <div className="relative flex flex-col items-center justify-center text-center px-6 py-16 lg:py-0 lg:w-[38vw] lg:h-full lg:px-12 shrink-0 border-t border-ink-15 lg:border-t-0">
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-ink/15" />
            <p className="max-w-[18ch] font-display text-[clamp(1.7rem,2.6vw,2.5rem)] font-medium leading-[1.1] text-ink">
              Have a project or role in mind?
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              data-cursor-hover="true"
              className="work-link mt-8"
            >
              Contact Me
              <span aria-hidden="true" className="work-link__arrow">
                →
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Full Project Detail Page Modal (Portaled to body above Navbar & GSAP pin) */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-paper text-ink shadow-2xl border border-ink-15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Sticky Close & Project Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-ink-15 bg-paper/95 px-6 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-accent">
                  <span>Project {selectedProject.number}</span>
                  <span className="text-muted">•</span>
                  <span className="text-muted">{selectedProject.category}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close project detail page"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 bg-ink/5 text-ink hover:bg-ink hover:text-paper transition"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Detail Page Content */}
              <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                {/* Hero Split: Image Left + Overview Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-ink-15 bg-ink/5 aspect-[16/10]">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                        {selectedProject.subtitle}
                      </span>
                      <span className="rounded-full border border-ink-15 px-3 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-muted">
                        {selectedProject.role} · {selectedProject.year}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[0.01em] text-ink">
                      {selectedProject.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink/85">
                      {selectedProject.overview}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-ink/5 border border-ink-15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {selectedProject.github && (
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-hover="true"
                          className="cta !py-2.5 !text-xs"
                        >
                          <GithubIcon size={15} />
                          <span>View on GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t border-ink-15 pt-7">
                  <div className="rounded-2xl border border-ink-15 bg-ink/[0.02] p-5">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                      The Challenge
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-ink-15 bg-ink/[0.02] p-5">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-accent">
                      The Solution
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Key Highlights & Deliverables */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-ink-15 pt-7">
                  <div className="md:col-span-7">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink">
                      <Layers size={15} className="text-accent" />
                      Key Engineering Highlights
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {selectedProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink/80"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-ink">
                      <CheckCircle2 size={15} className="text-accent" />
                      Deliverables
                    </h4>
                    <ul className="mt-4 space-y-2.5">
                      {selectedProject.deliverables.map((del) => (
                        <li
                          key={del}
                          className="rounded-xl border border-ink-15 bg-ink/[0.02] px-3.5 py-2.5 text-xs font-semibold text-ink/85"
                        >
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Next / Previous Project Navigation */}
                <div className="flex items-center justify-between border-t border-ink-15 pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-ink-15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ink hover:border-accent hover:text-accent transition"
                  >
                    <ChevronLeft size={15} />
                    Previous Project
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((i) => (i + 1) % PROJECTS.length)}
                    className="inline-flex items-center gap-2 rounded-full border border-ink-15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ink hover:border-accent hover:text-accent transition"
                  >
                    Next Project
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
