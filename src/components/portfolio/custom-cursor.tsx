"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const smoothX = useSpring(x, { stiffness: 280, damping: 26, mass: 0.2 });
  const smoothY = useSpring(y, { stiffness: 280, damping: 26, mass: 0.2 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-6 w-6 rounded-full border border-cyan-300/70 mix-blend-screen md:block"
        style={{ x: smoothX, y: smoothY }}
      />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[69] hidden h-12 w-12 rounded-full bg-cyan-400/20 blur-xl md:block"
        style={{ x: smoothX, y: smoothY }}
      />
    </>
  );
}
