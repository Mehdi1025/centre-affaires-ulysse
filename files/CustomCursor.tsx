"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";

/**
 * CustomCursor
 * --------------------------------------------------------------------------
 * Deux couches :
 *   - un POINT central qui colle instantanément à la souris (netteté)
 *   - un ANNEAU qui suit avec du ressort (spring) -> sensation de fluidité
 *
 * Astuce technique : on sépare le POSITIONNEMENT (élément externe, piloté par
 * les MotionValues x/y) du CENTRAGE (élément interne, translate -50% statique
 * via Tailwind). Ça évite tout conflit entre `x` (Framer) et `translateX`.
 *
 * Détails "haut de gamme" :
 *   - se cache tant que la souris n'a pas bougé (pas de flash au chargement)
 *   - désactivé sur écrans tactiles (pas de vrai pointeur)
 *   - respecte prefers-reduced-motion
 *   - réagit aux variants globaux (hover / text) via useCursor()
 */
export default function CustomCursor() {
  const { variant, label } = useCursor();
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(true);

  // Position brute de la souris.
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Ressort pour l'anneau (le point, lui, suit x/y directement).
  const springConfig = { damping: 26, stiffness: 320, mass: 0.6 };
  const ringX = useSpring(x, springConfig);
  const ringY = useSpring(y, springConfig);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduce) {
      setEnabled(false);
      return;
    }

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y, visible]);

  if (!enabled) return null;

  const isText = variant === "text";
  const isHover = variant === "hover";
  const isHidden = variant === "hidden";
  const ringSize = isText ? 84 : isHover ? 56 : 34;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
    >
      {/* ANNEAU — positionnement piloté par le ressort */}
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible && !isHidden ? 1 : 0,
            backgroundColor: isText ? "var(--color-accent)" : "rgba(255,255,255,0)",
            borderColor: isText ? "rgba(0,0,0,0)" : "rgba(244,241,234,0.6)",
          }}
          transition={{ type: "spring", damping: 20, stiffness: 260, mass: 0.5 }}
        >
          <AnimatePresence>
            {isText && label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="text-[11px] font-medium uppercase tracking-widest text-ink"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* POINT central — positionnement direct (sans ressort) */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div
          className="h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-offwhite"
          animate={{ opacity: visible && !isText && !isHidden ? 1 : 0 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </div>
  );
}
