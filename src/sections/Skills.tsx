import { motion } from "motion/react";
import { skillGroups } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { SectionShell } from "../components/SectionShell";

export function Skills() {
  return (
    <SectionShell id="skills" className="pt-20 sm:pt-24 lg:pt-28">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <SectionHeading
          number="04 / STACK"
          title="A focused stack with layered expertise across software, data, and infrastructure."
          description="The skill groups are organized to read like the way the work is actually done: language foundations, application layers, and the systems underneath."
        />

        <div className="grid gap-4">
          {skillGroups.map((group, groupIndex) => (
            <motion.article
              key={group.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: groupIndex * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl"
            >
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-accent/90">{group.label}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className="rounded-full border border-white/10 bg-bg/70 px-4 py-2 font-mono text-[0.64rem] uppercase tracking-[0.24em] text-text transition duration-300 hover:border-accent/30 hover:bg-accent/10"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}