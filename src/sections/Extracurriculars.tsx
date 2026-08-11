import { motion } from "motion/react";
import { extracurriculars } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { SectionShell } from "../components/SectionShell";

export function Extracurriculars() {
  return (
    <SectionShell id="extras" className="pt-20 sm:pt-24 lg:pt-28">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <SectionHeading
          number="05 / EXTRACURRICULARS"
          title="Small leadership roles that still map to shipping and coordination."
          description="These roles are compact in the profile, but they reinforce the communication, mentoring, and execution side of the work."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {extracurriculars.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
            >
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-muted">{item.org}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-text">{item.title}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-muted">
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