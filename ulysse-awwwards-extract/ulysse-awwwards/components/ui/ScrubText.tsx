"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * ScrubText
 * --------------------------------------------------------------------------
 * Chaque mot s'éclaircit au fil du scroll : le texte se lit littéralement au
 * rythme de la molette. Réservé au manifeste — un seul emploi sur la page
 * pour que l'effet reste un moment et non un tic.
 */
export default function ScrubText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={`${word}-${i}`}
            progress={scrollYProgress}
            range={[start, end]}
            still={!!reduce}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);

  return (
    <span className="relative mr-[0.28em] mt-[0.12em]">
      {/* Calque fantôme : garde la ligne de base stable */}
      <span className="opacity-15">{children}</span>
      <motion.span
        style={{ opacity: still ? 1 : opacity }}
        className="absolute left-0 top-0"
      >
        {children}
      </motion.span>
    </span>
  );
}
