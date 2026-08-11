import { motion } from "motion/react";
import { projects } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { SectionShell } from "../components/SectionShell";

function ProjectVisual({ accent }: { accent: "cyan" | "violet" }) {
  const toneClass = accent === "cyan" ? "from-accent/30 to-transparent" : "from-violet-400/30 to-transparent";

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
      <div className={`absolute inset-0 bg-gradient-to-br ${toneClass} opacity-70`} />
      <div className="relative grid h-56 gap-3 sm:h-64">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 rounded-2xl border border-white/10 bg-bg/80 p-4">
            <div className="flex items-center justify-between text-[0.62rem] uppercase tracking-[0.28em] text-muted">
              <span>ingest</span>
              <span>stream</span>
            </div>
            <div className="mt-5 space-y-3">
              {["applications", "meetings", "transcripts"].map((label, index) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_0_5px_rgba(99,213,255,0.12)]" />
                  <div className="h-px flex-1 bg-white/10" />
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-text">
                    {label}
                  </span>
                  <div className="h-px flex-1 bg-white/10" />
                  <div className={`h-2 w-2 rounded-full ${index === 2 ? "bg-accent" : "bg-white/20"}`} />
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-muted">decisioning</p>
            <div className="mt-4 flex h-full flex-col justify-between">
              <div>
                <div className="rounded-2xl border border-accent/20 bg-accent/10 px-3 py-2 text-sm text-text">rank</div>
                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-text">validate</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-bg/90 p-3">
                <div className="h-2 w-24 rounded-full bg-gradient-to-r from-accent to-violet-400" />
                <div className="mt-3 h-1.5 w-full rounded-full bg-white/8" />
                <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/8" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {["RAG", "Kafka CDC", "FastAPI"].map((label) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.24em] text-text">
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <SectionShell id="projects" className="pt-20 sm:pt-24 lg:pt-28">
      <div className="grid gap-10 lg:gap-16">
        <SectionHeading
          number="03 / SELECTED WORK"
          title="Bento-style projects with engineering depth instead of placeholder screenshots."
          description="These are two representative projects from the profile: one agentic backend system for decision support and one mobile workflow system for leave and security management."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl ${
                index === 0 ? "lg:col-span-7" : "lg:col-span-5"
              }`}
              whileHover={{ y: -4 }}
            >
              <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,213,255,0.12),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_30%)]" />
              </div>

              <div className="relative flex flex-col gap-6 lg:h-full">
                <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                  <div className="max-w-2xl">
                    <p className="font-mono text-[0.64rem] uppercase tracking-[0.34em] text-accent/90">{project.category}</p>
                    <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">{project.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
                  </div>
                  <div className="rounded-full border border-white/10 bg-bg/70 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.26em] text-muted">
                    {project.context}
                  </div>
                </div>

                <ProjectVisual accent={project.accent} />

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-bg/65 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-text transition duration-300 group-hover:border-accent/30 group-hover:bg-accent/10"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <ul className="space-y-3 text-sm leading-7 text-muted">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}