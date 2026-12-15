"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/* A 3px accent line across the top of the viewport that fills as the case study is read. */
export function ReadingProgress() {
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  if (calm) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
    />
  );
}
