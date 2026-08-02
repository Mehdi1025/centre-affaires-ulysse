"use client";

import {
  useRef,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  /** Intensité de l'attraction (0.2 = subtil, 0.6 = très aimanté). */
  strength?: number;
  /** Label affiché dans le curseur au survol. */
  cursorLabel?: string;
};

/**
 * MagneticButton
 * --------------------------------------------------------------------------
 * L'élément se décale vers le pointeur, puis revient en douceur (spring).
 * Le contenu suit un peu plus fort que le conteneur : léger effet de
 * profondeur. Désactivé si l'utilisateur limite les animations.
 */
export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  type = "button",
  strength = 0.3,
  cursorLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { setCursor, resetCursor } = useCursor();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { damping: 15, stiffness: 180, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const handleMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleEnter = () =>
    cursorLabel ? setCursor("text", cursorLabel) : setCursor("hover");

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
  };

  const inner = (
    <span
      className={cn(
        "relative inline-flex items-center justify-center gap-2.5",
        "px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em]",
        className
      )}
    >
      {children}
    </span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      {href ? (
        <a href={href} className="block">
          {inner}
        </a>
      ) : (
        <button type={type} onClick={onClick} className="block">
          {inner}
        </button>
      )}
    </motion.div>
  );
}
