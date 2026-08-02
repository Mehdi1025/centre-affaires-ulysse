"use client";

import { motion } from "framer-motion";
import MaskText from "@/components/ui/MaskText";
import { fadeUp, staggerContainer, drawLine } from "@/lib/animations";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow?: string;
  title: string[];
  /** Ligne en Cormorant italique, posée sous le titre display. */
  accent?: string;
  description?: string;
  badge?: string;
  /** Repère de section, affiché en mono à droite du filet. */
  index?: string;
  className?: string;
  dark?: boolean;
};

/**
 * En-tête de section : filet qui se dessine, repère de section en mono,
 * titre display masqué + contrepoint en serif italique.
 */
export default function SectionIntro({
  eyebrow,
  title,
  accent,
  description,
  badge,
  index,
  className,
  dark = false,
}: SectionIntroProps) {
  return (
    <motion.div
      variants={staggerContainer(0.08, 0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12% 0px" }}
      className={cn("mb-14 md:mb-20", className)}
    >
      {(eyebrow || index) && (
        <>
          <motion.div
            variants={drawLine}
            className={cn(
              "mb-4 h-px w-full origin-left",
              dark ? "bg-cream-light/25" : "bg-ink/20"
            )}
          />
          <motion.div
            variants={fadeUp}
            className="mb-8 flex items-baseline justify-between gap-6"
          >
            <span
              className={cn(
                "font-mono text-[10px] uppercase tracking-[0.24em] md:text-[11px]",
                dark ? "text-cream-light/60" : "text-muted"
              )}
            >
              {eyebrow}
            </span>
            {index && (
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.24em] md:text-[11px]",
                  dark ? "text-cream-light/40" : "text-ink/40"
                )}
              >
                {index}
              </span>
            )}
          </motion.div>
        </>
      )}

      <h2
        className={cn(
          "font-display uppercase leading-[0.92] tracking-tightest",
          "text-[clamp(2.25rem,6vw,4.75rem)]",
          dark ? "text-cream-light" : "text-ink"
        )}
      >
        <MaskText as="span" lines={title} />
      </h2>

      {accent && (
        <span
          className={cn(
            "mt-1 block font-serif italic leading-[1] tracking-normal",
            "text-[clamp(1.75rem,4.5vw,3.5rem)]",
            dark ? "text-cream-light/85" : "text-ink/80"
          )}
        >
          <MaskText as="span" lines={[accent]} delay={0.18} />
        </span>
      )}

      {badge && (
        <motion.span
          variants={fadeUp}
          className={cn(
            "mt-6 inline-block rounded-full border px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em]",
            dark
              ? "border-cream-light/30 text-cream-light/80"
              : "border-ink/40 text-ink"
          )}
        >
          {badge}
        </motion.span>
      )}

      {description && (
        <motion.p
          variants={fadeUp}
          className={cn(
            "mt-7 max-w-xl text-[15px] leading-relaxed md:text-base",
            dark ? "text-cream-light/65" : "text-muted"
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
