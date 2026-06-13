"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
        >
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              className="h-24 w-24 rounded-full border border-cyan-300/40"
              animate={{ rotate: 360 }}
              transition={{ duration: 2.8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <motion.div
              className="absolute h-14 w-14 rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 blur-[2px]"
              animate={{ scale: [1, 1.2, 1], opacity: [0.9, 0.45, 0.9] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            />
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200">Initializing Digital Universe</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
