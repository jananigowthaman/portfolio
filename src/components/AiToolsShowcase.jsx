import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import TechIcon from './TechIcon';

gsap.registerPlugin(ScrollTrigger);

const AI_TOOLS = [
  {
    name: 'CursorAI',
    domain: 'cursor.com',
    tag: 'AI Code Editor',
    detail: 'Multi-file refactoring, inline generation, and rapid full-stack prototyping.',
  },
  {
    name: 'Claude',
    domain: 'claude.ai',
    tag: 'Architecture & Logic',
    detail: 'System design, clean Laravel/React debugging, and complex problem solving.',
  },
  {
    name: 'Antigravity',
    domain: 'antigravity.google',
    tag: 'Agentic Engineering',
    detail: 'Autonomous task execution, project setup, and end-to-end feature delivery.',
  },
  {
    name: 'ChatGPT',
    domain: 'chatgpt.com',
    tag: 'Rapid Ideation',
    detail: 'Quick brainstorming, SQL query optimization, and edge-case exploration.',
  },
  {
    name: 'Codex',
    domain: 'openai.com',
    tag: 'Code Synthesis',
    detail: 'Automated boilerplate generation, unit test scaffolding, and API helpers.',
  },
  {
    name: 'Perplexity',
    domain: 'perplexity.ai',
    tag: 'Technical Research',
    detail: 'Real-time documentation lookup, framework comparisons, and SEO insights.',
  },
];

function BrandLogo({ name, domain, size = 40 }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <TechIcon name={name} size={size} />;
  }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${domain}&sz=256`}
      alt={`${name} logo`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
      className="rounded-3xl object-contain shrink-0"
      loading="lazy"
    />
  );
}

export default function AiToolsShowcase() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(2); // Default: Antigravity
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ai-neat-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Gentle staggered wave float on the 6 AI cards
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, {
          y: i % 2 === 0 ? -6 : 6,
          duration: 2.6 + i * 0.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AI_TOOLS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeTool = AI_TOOLS[activeIdx];

  return (
    <section
      id="ai-tools"
      ref={sectionRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative scroll-mt-24 overflow-hidden border-t border-ink-15 bg-paper py-20 md:py-28"
    >
      <div className="editorial-container relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="ai-neat-reveal inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
              <Sparkles size={14} className="animate-spin" style={{ animationDuration: '8s' }} />
              AI-Accelerated Workflow
            </span>
            <h2 className="ai-neat-reveal mt-3 font-display text-[clamp(2.4rem,6.5vw,5rem)] font-medium leading-[0.95] tracking-[0.02em] text-ink">
              AI Tools &amp; Agents
            </h2>
          </div>

          <p className="ai-neat-reveal max-w-md text-sm leading-relaxed text-muted">
            Modern AI coding assistants and research agents integrated into my engineering workflow
            for faster, cleaner delivery.
          </p>
        </div>

        {/* Split Stage: Primary-Color Orbital Hub (Left) + 2x3 Animated Cards (Right) */}
        <div className="ai-neat-reveal mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Very Big Logo + Simple Usage Description */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center py-6 text-center">
            <div className="flex items-center justify-center transition-transform duration-300">
              <BrandLogo name={activeTool.name} domain={activeTool.domain} size={180} />
            </div>

            <p className="mt-7 max-w-sm text-base leading-relaxed text-ink/85">
              {activeTool.detail}
            </p>
          </div>

          {/* Right: 2x3 Neat Floating Brand Logo Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
            {AI_TOOLS.map((tool, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={tool.name}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  data-cursor-hover="true"
                  className={`group relative flex flex-col items-center justify-center rounded-3xl border p-6 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-accent bg-accent/[0.08] -translate-y-1'
                      : 'border-ink-15 bg-ink/[0.02] hover:border-accent/50 hover:bg-ink/[0.04]'
                  }`}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ink-15 bg-paper transition-transform duration-300 group-hover:scale-110">
                    <BrandLogo name={tool.name} domain={tool.domain} size={38} />
                  </div>

                  <span className="mt-4 font-display text-base font-bold tracking-[0.02em] text-ink">
                    {tool.name}
                  </span>
                  <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    {tool.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
