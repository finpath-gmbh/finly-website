"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fades its children in when they scroll into view, once.
 * Use it for content below the fold; above-the-fold heroes use the CSS class "fp-enter"
 * so they are visible before JavaScript loads.
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
