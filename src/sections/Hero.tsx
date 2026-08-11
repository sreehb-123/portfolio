import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MagneticButton } from "../components/MagneticButton";
import { siteCopy } from "../data/portfolio";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 24]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 2]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reducedMotion ? 1 : 1.02]);
  const baseUrl = import.meta.env.BASE_URL;
  const portraitSrc = `${baseUrl}harsha.jpg`;

  return (
    <section id="home" ref={sectionRef} className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-28 sm:px-6 lg:pb-16 lg:pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.72rem] uppercase tracking-[0.32em] text-muted backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_6px_rgba(99,213,255,0.10)]" />
            Software Engineer • AI • Backend • Cloud
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl font-display text-5xl font-semibold tracking-tight text-text sm:text-6xl lg:text-7xl"
          >
            Building systems that
            <span className="block text-white/80">actually do something.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg"
          >
            {siteCopy.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <MagneticButton tone="primary" href="#projects" onClick={() => onNavigate("projects")}>
              View Projects
            </MagneticButton>
            <MagneticButton tone="secondary" href={siteCopy.github} target="_blank" rel="noreferrer">
              GitHub
            </MagneticButton>
            <MagneticButton tone="secondary" href={siteCopy.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </MagneticButton>
            <MagneticButton tone="secondary" href="#contact" onClick={() => onNavigate("contact")}>
              Contact
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-3 sm:grid-cols-3"
          >
            {[
              [siteCopy.education.institution, siteCopy.education.degree],
              ["Current role", "SDE Intern @ Siemens"],
              ["Focus", "Backend • AI • Infrastructure"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.32em] text-muted">{label}</p>
                <p className="mt-2 text-sm leading-6 text-text">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: 0.14, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: imageY, rotate: imageRotate, scale: imageScale }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle,rgba(99,213,255,0.22),transparent_62%)] blur-2xl" />
          <div className="relative h-full overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.03] p-3 shadow-glow backdrop-blur-xl">
            <div className="absolute inset-0 rounded-[2rem] border border-white/5" />
            <div className="relative overflow-hidden rounded-[1.55rem] border border-white/10 bg-bg/70">
              <img
                src={portraitSrc}
                alt="Sai Sreeharsha portrait"
                className="h-full w-full object-cover object-center"
                loading="eager"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 via-bg/30 to-transparent p-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-accent/90">Building / Shipping / Learning</p>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-white/80">
                      Infrastructure-minded engineering with a bias toward useful, production-ready systems.
                    </p>
                  </div>
                  <div className="rounded-full border border-accent/20 bg-bg/60 px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.28em] text-accent backdrop-blur-md">
                    IIT Dharwad
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -left-4 top-16 hidden rounded-2xl border border-white/10 bg-bg/80 px-4 py-3 text-xs text-text shadow-glow backdrop-blur-xl md:block">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.28em] text-muted">Status</p>
            <p className="mt-2 text-sm">Currently at Siemens</p>
          </div>

          <div className="absolute -right-4 bottom-16 hidden rounded-2xl border border-white/10 bg-bg/80 px-4 py-3 text-xs text-text shadow-glow backdrop-blur-xl md:block">
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.28em] text-muted">Mode</p>
            <p className="mt-2 text-sm">Systems / AI / Cloud</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}