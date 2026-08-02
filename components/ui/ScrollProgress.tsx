"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Filet de progression posé sous le header. Assez fin pour ne jamais
 * concurrencer la typographie, assez présent pour situer la lecture.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[2px] w-full origin-left bg-brand"
    />
  );
}
