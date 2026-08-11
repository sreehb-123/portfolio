import { motion } from "motion/react";
import { useState } from "react";
import { siteCopy } from "../data/portfolio";
import { MagneticActionButton, MagneticButton } from "../components/MagneticButton";
import { SectionShell } from "../components/SectionShell";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(siteCopy.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <SectionShell id="contact" className="pb-20 pt-20 sm:pb-28 sm:pt-24 lg:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12%" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(99,213,255,0.10),rgba(255,255,255,0.03))] p-8 backdrop-blur-xl sm:p-10 lg:p-12"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,213,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_22%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-accent/90">06 / CONTACT</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-text sm:text-5xl lg:text-6xl">
              Have a problem worth building?
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              I’m happy to talk about backend systems, AI workflows, infrastructure, or product ideas that need a careful implementation.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <a
              href={`mailto:${siteCopy.email}`}
              className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-bg/85 px-5 py-4 text-center font-display text-lg font-semibold text-text shadow-glow transition duration-300 hover:border-accent/30 hover:bg-bg lg:w-auto"
            >
              {siteCopy.email}
            </a>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <MagneticActionButton type="button" onClick={handleCopy} tone="secondary">
                {copied ? "Copied" : "Copy email"}
              </MagneticActionButton>
              <MagneticButton tone="secondary" href={siteCopy.github} target="_blank" rel="noreferrer">
                GitHub
              </MagneticButton>
              <MagneticButton tone="secondary" href={siteCopy.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </MagneticButton>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionShell>
  );
}