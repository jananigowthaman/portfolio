import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import AboutAndExperience from './components/AboutAndExperience';
import ContactModal from './components/ContactModal';
import CustomCursor from './components/CustomCursor';
import EducationSection from './components/EducationSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import ExperienceShowcase from './components/ExperienceShowcase';
import TechLogosShowcase from './components/TechLogosShowcase';
import AiToolsShowcase from './components/AiToolsShowcase';
import WorkShowcase from './components/WorkShowcase';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Preloader onComplete={() => setReady(true)} />
      <CustomCursor />

      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <Hero ready={ready} onOpenContact={() => setContactOpen(true)} />
        <ExperienceShowcase />
        <TechLogosShowcase />
        <WorkShowcase onOpenContact={() => setContactOpen(true)} />
        <AiToolsShowcase />
        <AboutAndExperience />
        <EducationSection />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
