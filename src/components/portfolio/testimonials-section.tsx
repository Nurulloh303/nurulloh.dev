"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/seed-data";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((state) => (state + 1) % testimonials.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const item = testimonials[active];

  return (
    <section id="testimonials" className="mx-auto mt-28 max-w-5xl px-6">
      <SectionHeading
        eyebrow="Testimonials"
        title="Trusted by founders and engineering leaders"
        description="Premium animated carousel presenting feedback from collaborators and product teams."
      />

      <div className="mt-10 rounded-[2rem] border border-white/15 bg-slate-900/55 p-8 backdrop-blur-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
          >
            <Quote className="h-8 w-8 text-cyan-300" />
            <p className="mt-4 text-lg leading-relaxed text-slate-100 md:text-xl">“{item.quote}”</p>
            <div className="mt-6">
              <p className="font-semibold text-white">{item.name}</p>
              <p className="text-sm text-slate-300">
                {item.role} • {item.company}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex gap-2">
          {testimonials.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              onClick={() => setActive(index)}
              className={`h-1.5 rounded-full transition ${index === active ? "w-10 bg-cyan-300" : "w-6 bg-white/25"}`}
              aria-label={`Show testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
