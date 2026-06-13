"use client";

import { motion } from "framer-motion";
import { Download, Rocket, SendHorizontal } from "lucide-react";
import { useEffect, useState } from "react";

import { HeroCanvas } from "@/components/portfolio/hero-canvas";
import { GlowButton } from "@/components/ui/glow-button";
import { heroStats } from "@/lib/seed-data";
import { siteConfig } from "@/lib/site-config";

const rotatingWords = ["Backend Developer", "Software Engineer", "System Architect", "Platform Builder"];

export function HeroSection() {
  const [typedLength, setTypedLength] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const currentWord = rotatingWords[wordIndex];
    const timer = window.setInterval(() => {
      setTypedLength((prev) => {
        if (prev >= currentWord.length) {
          window.clearInterval(timer);
          window.setTimeout(() => {
            setTypedLength(0);
            setWordIndex((state) => (state + 1) % rotatingWords.length);
          }, 1200);
          return prev;
        }
        return prev + 1;
      });
    }, 80);

    return () => window.clearInterval(timer);
  }, [wordIndex]);

  return (
    <section id="home" className="relative overflow-hidden pt-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div className="space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200"
          >
            {siteConfig.title}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-balance bg-gradient-to-r from-white via-cyan-100 to-violet-200 bg-clip-text text-4xl font-semibold leading-tight text-transparent md:text-6xl"
          >
            NURULLOH MAKHMUDALIYEV
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-xl font-medium text-slate-200 md:text-2xl"
          >
            Building Scalable Backend Systems for the Future
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-pretty text-base leading-relaxed text-slate-300 md:text-lg"
          >
            I design distributed architectures, high-performance APIs, and resilient data systems that empower ambitious products to scale globally.
          </motion.p>

          <p className="text-sm uppercase tracking-[0.25em] text-indigo-200">
            {rotatingWords[wordIndex].slice(0, typedLength)}
            <span className="ml-1 animate-pulse text-cyan-300">|</span>
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="flex flex-wrap gap-3"
          >
            <GlowButton href="#projects" className="gap-2">
              <Rocket className="h-4 w-4" /> Explore My Work
            </GlowButton>
            <GlowButton href="#contact" className="bg-white/5 from-slate-700/40 via-slate-700/40 to-slate-700/40 shadow-none">
              <SendHorizontal className="mr-2 h-4 w-4" /> Contact Me
            </GlowButton>
            <GlowButton href="/resume.pdf" className="bg-white/5 from-violet-500/60 via-indigo-500/60 to-cyan-500/60">
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </GlowButton>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {heroStats.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                <p className="text-2xl font-semibold text-cyan-200">
                  {item.value}
                  {item.suffix}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -left-12 top-10 h-44 w-44 rounded-full bg-cyan-500/30 blur-3xl" />
          <div className="absolute -bottom-14 right-8 h-52 w-52 rounded-full bg-violet-500/30 blur-3xl" />
          <HeroCanvas />
        </motion.div>
      </div>
    </section>
  );
}
