"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  /** Intensité de l'attraction (0.2 = subtil, 0.6 = très aimanté). */
  strength?: number;
};

/**
 * MagneticButton
 * --------------------------------------------------------------------------
 * L'élément se décale vers le pointeur quand la souris entre dans sa zone,
 * puis revient en douceur (spring) à la sortie. Le contenu interne suit un
 * peu plus fort que le fond -> effet de "profondeur".
 */
export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { setCursor, resetCursor } = useCursor();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { damping: 15, stiffness: 180, mass: 0.4 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Décalage par rapport au centre du bouton.
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleEnter = () => setCursor("hover");
  const handleLeave = () => {
    x.set(0);
    y.set(0);
    resetCursor();
  };

  const Tag = href ? motion.a : motion.button;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ x: sx, y: sy }}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        // Le contenu suit un peu plus que le conteneur (parallaxe interne).
        style={{ x: sx, y: sy }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 rounded-full",
          "px-8 py-4 text-sm font-medium tracking-wide",
          "bg-offwhite text-ink transition-colors duration-300",
          "hover:bg-accent hover:text-offwhite",
          className
        )}
      >
        {children}
      </Tag>
    </motion.div>
  );
}
