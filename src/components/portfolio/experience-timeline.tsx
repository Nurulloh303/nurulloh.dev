"use client";

import { motion } from "framer-motion";

import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/seed-data";

export function ExperienceTimeline() {
  return (
    <section id="experience" className="mx-auto mt-28 max-w-6xl px-6">
      <SectionHeading
        eyebrow="Experience"
        title="Career milestones and architecture wins"
        description="An animated timeline highlighting professional growth, achievements, and high-impact engineering outcomes."
      />

      <div className="relative mt-12 space-y-8 before:absolute before:left-4 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-400/40 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
        {experiences.map((item, index) => (
          <motion.article
            key={item.id}
            className={`relative md:w-1/2 ${index % 2 ? "md:ml-auto" : ""}`}
            initial={{ opacity: 0, x: index % 2 ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full border border-cyan-200 bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)] md:left-auto md:right-0 md:translate-x-1/2" />

            <div className="ml-10 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur md:ml-0 md:mr-10 md:rounded-3xl md:border-white/10 md:bg-slate-900/40">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">{item.period}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{item.role}</h3>
              <p className="text-sm text-slate-300">{item.company}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-200">
                {item.highlights.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              {item.certifications?.length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.certifications.map((cert) => (
                    <span key={cert} className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-100">
                      {cert}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
