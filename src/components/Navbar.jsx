import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './TechIcon';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#work' },
  { label: 'AI Tools', href: '#ai-tools' },
  { label: 'About Me', href: '#about' },
  { label: 'Education', href: '#education' },
];

export default function Navbar({ onOpenContact }) {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 90);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[1000] transition-all duration-300"
      data-compact={compact ? 'true' : 'false'}
    >
      <div className="site-bar flex items-center justify-between gap-4">
        <a
          href="#top"
          data-cursor-hover="true"
          className="flex shrink-0 whitespace-nowrap items-baseline gap-1.5 font-display text-2xl md:text-3xl font-black tracking-[0.03em] text-ink"
        >
          <span>{PROFILE.initials}</span>
          <span className="text-accent">.</span>
          <span className="hidden sm:inline-block ml-1.5 text-[0.65rem] font-body font-bold uppercase tracking-[0.2em] text-muted">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor-hover="true"
              className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.14em] xl:tracking-[0.16em] text-ink/80 hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}

          <div className="flex items-center gap-2 pl-1">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover="true"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 text-ink/80 hover:border-accent hover:text-accent transition-colors"
            >
              <LinkedinIcon size={15} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover="true"
              aria-label="GitHub"
              title="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 text-ink/80 hover:border-accent hover:text-accent transition-colors"
            >
              <GithubIcon size={15} />
            </a>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            data-cursor-hover="true"
            className="whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-paper transition-transform hover:scale-105"
          >
            Let&apos;s Connect
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 text-ink/80"
          >
            <LinkedinIcon size={15} />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 text-ink/80"
          >
            <GithubIcon size={15} />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-15 text-ink"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-ink-15 bg-paper/95 backdrop-blur-md px-6 py-6">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-ink transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenContact();
              }}
              className="w-fit text-left font-display text-2xl font-bold uppercase tracking-[0.04em] text-ink transition-colors hover:text-accent"
            >
              Let&apos;s Connect
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
