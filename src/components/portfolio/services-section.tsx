"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";

import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/lib/seed-data";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto mt-28 max-w-7xl px-6">
      <SectionHeading
        eyebrow="Services"
        title="Premium backend engineering services"
        description="Designed for founders, agencies, and teams that need high-performance infrastructure and dependable scalability."
      />

      <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service, idx) => {
          const LucideIcon =
            (Icons as unknown as Record<string, React.ElementType<{ className?: string }>>)[service.icon] ??
            Icons.Server;

          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-white/15 bg-slate-900/50 p-5 backdrop-blur"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.glow} opacity-0 blur-2xl transition duration-500 group-hover:opacity-100`} />
              <div className="relative z-10">
                <div className="inline-flex rounded-2xl border border-white/15 bg-white/10 p-3 text-cyan-200">
                  <LucideIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{service.description}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                  {service.bullets.map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
