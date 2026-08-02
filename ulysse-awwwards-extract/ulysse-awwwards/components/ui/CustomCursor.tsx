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
 *   - un ANNEAU qui suit avec du ressort -> sensation de fluidité
 *
 * Le POSITIONNEMENT (élément externe, piloté par les MotionValues) est séparé
 * du CENTRAGE (élément interne, translate -50% statique) pour éviter tout
 * conflit entre `x` et `translateX`.
 *
 * Détails : masqué tant que la souris n'a pas bougé, désactivé au tactile,
 * respecte prefers-reduced-motion, réagit aux variants via useCursor().
 */
export default function CustomCursor() {
  const { variant, label } = useCursor();
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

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
      setVisible(true);
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const isText = variant === "text";
  const isHover = variant === "hover";
  const isHidden = variant === "hidden";

  const base = isText ? 92 : isHover ? 54 : 32;
  const ringSize = pressed ? base * 0.86 : base;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* ANNEAU — piloté par le ressort */}
      <motion.div className="absolute left-0 top-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border"
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible && !isHidden ? 1 : 0,
            backgroundColor: isText ? "var(--color-ink)" : "rgba(17,17,17,0)",
            borderColor: isText ? "rgba(0,0,0,0)" : "rgba(17,17,17,0.32)",
          }}
          transition={{ type: "spring", damping: 20, stiffness: 260, mass: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {isText && label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.18 }}
                className="whitespace-nowrap px-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-cream-light"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* POINT central — sans ressort */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <motion.div
          className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
          animate={{
            opacity: visible && !isText && !isHidden ? 1 : 0,
            scale: pressed ? 1.6 : 1,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </div>
  );
}
