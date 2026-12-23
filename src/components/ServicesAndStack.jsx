import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Layers, ShoppingBag, TrendingUp } from 'lucide-react';
import { AI_TOOLS_SHOWCASE, SERVICES, TECH_STACK } from '../data/portfolio';
import TechIcon from './TechIcon';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = [Layers, Code2, ShoppingBag, TrendingUp];

export default function ServicesAndStack() {
  const containerRef = useRef(null);
  const [activeAiIdx, setActiveAiIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveAiIdx((i) => (i + 1) % AI_TOOLS_SHOWCASE.length);
    }, 3500);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card-anim', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#services',
          start: 'top 80%',
        },
      });

      gsap.from('.stack-group-anim', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: '#stack',
          start: 'top 82%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const activeAi = AI_TOOLS_SHOWCASE[activeAiIdx];

  return (
    <div ref={containerRef} className="bg-paper">
      {/* Services Section */}
      <section id="services" className="scroll-mt-24 py-20 md:py-28 border-t border-ink-15">
        <div className="editorial-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
                Capabilities
              </span>
              <h2 className="mt-3 font-display text-[clamp(2.3rem,6vw,4.75rem)] font-medium leading-[0.95] tracking-[0.02em] text-ink">
                Services &amp; Craft
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted leading-relaxed">
              Combining backend precision with modern frontend interactivity and digital growth
              execution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <div
                  key={service.number}
                  data-cursor-hover="true"
                  className="service-card-anim group rounded-2xl border border-ink-15 bg-ink/[0.015] p-7 md:p-9 transition-all duration-300 hover:border-accent hover:bg-ink/[0.03]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink/5 text-accent transition-transform duration-300 group-hover:scale-110">
                      <Icon size={20} />
                    </span>
                    <span className="font-display text-xs font-bold tracking-[0.18em] text-muted">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl md:text-3xl font-medium tracking-[0.02em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink-15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className="scroll-mt-24 py-20 md:py-28 border-t border-ink-15">
        <div className="editorial-container">
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
            Toolkit
          </span>
          <h2 className="mt-3 font-display text-[clamp(2.4rem,6.5vw,5rem)] font-medium leading-[0.95] tracking-[0.03em] text-ink">
            Tech Stack &amp; Tools
          </h2>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TECH_STACK.map((group) => (
              <div key={group.category} className="stack-group-anim border-t border-ink-15 pt-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                  {group.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      data-cursor-hover="true"
                      className="inline-flex items-center gap-2 rounded-xl border border-ink-15 bg-ink/[0.025] px-3.5 py-2 text-xs font-semibold text-ink transition-all hover:border-accent hover:-translate-y-0.5"
                    >
                      <TechIcon name={item} size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive AI Tools Spotlight + 3x2 Grid */}
          <div
            className="mt-20 pt-14 border-t border-ink-15"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
                  AI-Augmented Workflow
                </span>
                <h3 className="mt-1.5 font-display text-2xl md:text-3xl font-medium text-ink">
                  AI Tools I Ship With
                </h3>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Select any tool to inspect
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.45fr] gap-6 items-stretch">
              {/* Left Spotlight: Only Big Logo & Simple Usage Description */}
              <div
                key={activeAi.name}
                className="flex flex-col items-start justify-center py-6 pr-4 text-left"
              >
                <TechIcon name={activeAi.name} size={96} />

                <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
                  {activeAi.description}
                </p>
              </div>

              {/* Right 3x2 Interactive Logos: No Card, No Border, No Shadow */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 items-center">
                {AI_TOOLS_SHOWCASE.map((tool, idx) => {
                  const isActive = idx === activeAiIdx;
                  return (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() => setActiveAiIdx(idx)}
                      onMouseEnter={() => setActiveAiIdx(idx)}
                      data-cursor-hover="true"
                      className={`group flex flex-col items-center justify-center py-4 text-center transition-all duration-300 ${
                        isActive ? 'opacity-100 scale-105' : 'opacity-55 hover:opacity-100'
                      }`}
                    >
                      <div className="transition-transform duration-300 group-hover:scale-110">
                        <TechIcon name={tool.name} size={48} />
                      </div>
                      <span
                        className={`mt-3 font-display text-sm font-bold transition-colors ${
                          isActive ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {tool.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
