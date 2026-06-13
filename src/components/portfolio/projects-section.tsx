"use client";

import { motion } from "framer-motion";
import { ExternalLink, Search, Video } from "lucide-react";
import { useMemo, useState } from "react";

import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/seed-data";

const categories = ["all", "ai", "backend", "architecture", "platform"] as const;

export function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = activeCategory === "all" || project.category === activeCategory;
      const inTitle = project.title.toLowerCase().includes(query.toLowerCase());
      const inDescription = project.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && (inTitle || inDescription);
    });
  }, [query, activeCategory]);

  return (
    <section id="projects" className="mx-auto mt-28 max-w-7xl px-6">
      <SectionHeading
        eyebrow="Projects"
        title="Backend systems engineered for scale, velocity, and reliability"
        description="Dynamic project showcase with filtering, search, performance metrics, and case-study-oriented storytelling."
      />

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-wider transition ${
                activeCategory === category
                  ? "border-cyan-300 bg-cyan-400/20 text-cyan-100"
                  : "border-white/15 bg-white/5 text-slate-300 hover:border-cyan-200/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="flex w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 md:max-w-sm">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-sm text-slate-100 outline-none"
            placeholder="Search projects"
          />
        </label>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.08 }}
          >
            <GlassCard className="group h-full">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">{project.category}</p>
                    <h3 className="mt-1 text-2xl font-semibold text-white">{project.title}</h3>
                  </div>
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 p-2 text-slate-300 transition hover:border-cyan-300 hover:text-cyan-100"
                      aria-label={`Open ${project.title}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>

                <p className="text-sm leading-relaxed text-slate-300">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="grid gap-2 sm:grid-cols-3">
                  {project.metrics.map((metric) => (
                    <div key={metric} className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-cyan-100">
                      {metric}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-2 text-xs uppercase tracking-wide text-slate-300">
                  <button type="button" className="rounded-full border border-white/15 px-3 py-1.5 transition hover:border-cyan-300">
                    Live Preview
                  </button>
                  <button type="button" className="rounded-full border border-white/15 px-3 py-1.5 transition hover:border-cyan-300">
                    Case Study
                  </button>
                  <button type="button" className="inline-flex items-center rounded-full border border-white/15 px-3 py-1.5 transition hover:border-cyan-300">
                    <Video className="mr-1.5 h-3.5 w-3.5" /> Video Preview
                  </button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
