import { motion } from "motion/react";
import { experience } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { SectionShell } from "../components/SectionShell";

export function Experience() {
  return (
    <SectionShell id="experience" className="pt-20 sm:pt-24 lg:pt-28">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <SectionHeading
          number="02 / EXPERIENCE"
          title="A timeline of systems work, product thinking, and deployment discipline."
          description="The current role at Siemens is the center of the story. Before that, freelance web work at IIT Dharwad gave me a practical foundation in shipping responsive, maintainable web systems."
        />

        <div className="relative space-y-5 pl-1">
          <div className="absolute left-3 top-0 h-full w-px bg-white/10" />
          {experience.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
              className={`relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 pl-8 backdrop-blur-xl ${
                index === 0 ? "shadow-glow" : ""
              }`}
            >
              <div className="absolute left-[0.55rem] top-8 h-3 w-3 rounded-full border border-accent/35 bg-bg shadow-[0_0_0_6px_rgba(99,213,255,0.12)]" />
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-mono text-[0.64rem] uppercase tracking-[0.32em] text-accent/90">{item.company}</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-text">{item.role}</h3>
                </div>
                <p className="rounded-full border border-white/10 bg-bg/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.28em] text-muted">
                  {item.duration}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.22em] text-text transition duration-300 hover:border-accent/30 hover:bg-accent/10"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <ul className="mt-6 space-y-3 text-sm leading-7 text-muted">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}