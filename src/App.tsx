import Lenis from "lenis";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { AnimatedCursor } from "./components/AnimatedCursor";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { ScrollProgress } from "./components/ScrollProgress";
import { SiteNav } from "./components/SiteNav";
import { useActiveSection } from "./hooks/useActiveSection";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Extracurriculars } from "./sections/Extracurriculars";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

const sectionIds = ["home", "about", "experience", "projects", "skills", "extras", "contact"];

export function App() {
  const activeSection = useActiveSection(sectionIds);
  const reducedMotion = useReducedMotion() ?? false;
  const [pointerPosition, setPointerPosition] = useState({ x: 50, y: 18, enabled: false });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (value) => 1 - Math.pow(1 - value, 3),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    let animationFrame = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrame = window.requestAnimationFrame(raf);
    };

    animationFrame = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    if (!mediaQuery.matches) {
      return;
    }

    const handleMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      setPointerPosition({ x, y, enabled: true });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onNavigate = useMemo(
    () => (sectionId: string) => {
      const element = document.getElementById(sectionId);
      if (!element) {
        return;
      }

      element.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    },
    [reducedMotion],
  );

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-bg text-text antialiased selection:bg-accent/30 selection:text-white">
      <BackgroundEffects pointerX={pointerPosition.x} pointerY={pointerPosition.y} enabled={pointerPosition.enabled} />
      <ScrollProgress />
      <AnimatedCursor />
      <SiteNav activeSection={activeSection || "home"} onNavigate={onNavigate} />

      <main className="relative z-10">
        <Hero onNavigate={onNavigate} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Extracurriculars />
        <Contact />
      </main>

      <motion.footer
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-2 text-center text-xs text-muted sm:px-6"
      >
        <div className={`rounded-full border border-white/10 bg-bg/60 px-4 py-3 backdrop-blur-xl ${scrolled ? "shadow-glow" : ""}`}>
          © 2026 Sai Sreeharsha. Built with React, Vite, Tailwind CSS, Motion, and Lenis.
        </div>
      </motion.footer>
    </div>
  );
}