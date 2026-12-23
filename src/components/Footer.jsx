import { Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './TechIcon';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer id="contact" className="ft scroll-mt-24 overflow-hidden bg-onyx text-snow">
      <div className="mx-auto max-w-[1440px] px-6 pt-12 pb-6 md:px-12 md:pt-16 md:pb-8">
        <div className="text-[0.68rem] font-bold uppercase tracking-[0.18em]">
          <p>Open to Full Stack &amp; Frontend opportunities.</p>
        </div>

        {/* Evenly Spaced 3-Column Footer */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <h2 className="font-display text-[clamp(3.2rem,6.5vw,6.2rem)] font-medium leading-[0.9] tracking-[0.01em]">
            Let&apos;s build
            <br />
            <span className="bg-gradient-to-r from-[#2dd4bf] via-[#0D9488] to-[#5eead4] bg-clip-text text-transparent">
              something.
            </span>
          </h2>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-snow/50">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-3 text-base sm:text-lg font-medium">
              <li>
                <a href="#work" data-cursor-hover="true" className="ft-link">
                  Work
                </a>
              </li>
              <li>
                <a href="#services" data-cursor-hover="true" className="ft-link">
                  Services
                </a>
              </li>
              <li>
                <a href="#stack" data-cursor-hover="true" className="ft-link">
                  Stack
                </a>
              </li>
              <li>
                <a href="#experience" data-cursor-hover="true" className="ft-link">
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="/JananiGowthaman-Resume.pdf"
                  download="JananiGowthaman-Resume.pdf"
                  data-cursor-hover="true"
                  className="ft-link"
                >
                  Résumé ↓
                </a>
              </li>
              <li>
                <a href="#top" data-cursor-hover="true" className="ft-link">
                  Back to top ↑
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-snow/50">
              Get in touch
            </p>
            <p className="mt-4 flex items-center gap-2.5 text-sm sm:text-base font-medium">
              <Mail size={15} className="shrink-0 text-[#2dd4bf]" />
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor-hover="true"
                className="ft-link break-all"
              >
                {PROFILE.email}
              </a>
            </p>
            <p className="mt-2.5 flex items-center gap-2.5 text-sm sm:text-base font-medium">
              <Phone size={15} className="shrink-0 text-[#2dd4bf]" />
              <a href={PROFILE.phoneHref} data-cursor-hover="true" className="ft-link">
                {PROFILE.phone}
              </a>
            </p>
            <p className="mt-2.5 flex items-center gap-2.5 text-sm sm:text-base font-medium text-snow/85">
              <MapPin size={15} className="shrink-0 text-[#2dd4bf]" />
              <span>{PROFILE.location}</span>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-snow/90 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-colors"
              >
                <LinkedinIcon size={14} />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover="true"
                aria-label="GitHub"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-snow/90 hover:border-[#2dd4bf] hover:text-[#2dd4bf] transition-colors"
              >
                <GithubIcon size={14} />
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Only */}
        <div className="mt-10 border-t border-white/10 pt-5 text-center">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-snow/50">
            © {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
