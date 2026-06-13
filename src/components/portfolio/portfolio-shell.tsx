"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useState } from "react";

import { BlogSection } from "@/components/portfolio/blog-section";
import { CommandPalette } from "@/components/portfolio/command-palette";
import { ContactSection } from "@/components/portfolio/contact-section";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { ExperienceTimeline } from "@/components/portfolio/experience-timeline";
import { GitHubSection } from "@/components/portfolio/github-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { LoadingScreen } from "@/components/portfolio/loading-screen";
import { NurAiWidget } from "@/components/portfolio/nur-ai-widget";
import { ParticleBackground } from "@/components/portfolio/particle-background";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { PwaRegister } from "@/components/portfolio/pwa-register";
import { ServicesSection } from "@/components/portfolio/services-section";
import { TerminalPanel } from "@/components/portfolio/terminal-panel";
import { TestimonialsSection } from "@/components/portfolio/testimonials-section";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell() {
  const [language, setLanguage] = useState<"en" | "uz">("en");
  const [achievementUnlocked, setAchievementUnlocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>("[data-reveal]");

    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 82%" },
        },
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    if (clickCount >= 7) setAchievementUnlocked(true);
  }, [clickCount]);

  const languageLabel = useMemo(() => (language === "en" ? "EN" : "UZ"), [language]);

  return (
    <>
      <LoadingScreen />
      <CustomCursor />
      <ParticleBackground />
      <CommandPalette />
      <PwaRegister />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button
            type="button"
            onClick={() => setClickCount((count) => count + 1)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs tracking-[0.25em] text-cyan-100"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.9)]" /> NURULLOH
          </button>
          <nav className="hidden items-center gap-5 text-xs uppercase tracking-[0.2em] text-slate-300 md:flex">
            <a href="#projects">Projects</a>
            <a href="#services">Services</a>
            <a href="/kurs/backend">Kurs</a>
            <a href="#experience">Experience</a>
            <a href="#terminal">Terminal</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-slate-100"
              onClick={() => setLanguage((state) => (state === "en" ? "uz" : "en"))}
            >
              {languageLabel}
            </button>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-emerald-200">
              Available
            </span>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {achievementUnlocked ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed left-1/2 top-20 z-[70] -translate-x-1/2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-2 text-xs uppercase tracking-[0.2em] text-amber-100"
          >
            Achievement unlocked: Hidden architect node
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="relative z-10">
        <div data-reveal><HeroSection /></div>
        <div data-reveal><ProjectsSection /></div>
        <div data-reveal><ServicesSection /></div>
        <div data-reveal><ExperienceTimeline /></div>
        <div data-reveal><TestimonialsSection /></div>
        <div data-reveal><GitHubSection /></div>
        <div data-reveal><BlogSection /></div>
        <div data-reveal><TerminalPanel /></div>
        <div data-reveal><ContactSection /></div>
      </main>

      <NurAiWidget />
    </>
  );
}
