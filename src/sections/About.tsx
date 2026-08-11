import { motion } from "motion/react";
import { siteCopy } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { SectionShell } from "../components/SectionShell";

export function About() {
  return (
    <SectionShell id="about" className="pt-12 sm:pt-16 lg:pt-24">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <SectionHeading
          number="01 / ABOUT"
          title="A developer profile built around useful systems."
          description="I am a CSE student at IIT Dharwad who enjoys backend systems, AI/LLMs, cloud infrastructure, and web development. I like making technical work feel clear, calm, and reliable."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:col-span-2"
          >
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-accent/90">Currently</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-text">Software Development Engineer Intern @ Siemens</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                  Working on monitoring automation, incident workflows, and infrastructure validation.
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.28em] text-muted">
                July 2026 - December 2026
              </div>
            </div>
          </motion.article>

          {[
            {
              label: "Interested in",
              values: ["Backend Systems", "AI / RAG", "Cloud Infrastructure", "Developer Tools"],
            },
            {
              label: "Education",
              values: [siteCopy.education.institution, siteCopy.education.duration, `CGPA ${siteCopy.education.cgpa}`],
            },
          ].map((card) => (
            <motion.article
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
            >
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-muted">{card.label}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {card.values.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-white/10 bg-bg/70 px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-text"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(99,213,255,0.08),rgba(255,255,255,0.03))] p-6 backdrop-blur-xl sm:col-span-2"
          >
            <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-accent/90">Now</p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-text/90">
              I care about systems that reduce friction for people who operate them. My favorite projects sit between product, automation, and infrastructure.
            </p>
          </motion.article>
        </div>
      </div>
    </SectionShell>
  );
}