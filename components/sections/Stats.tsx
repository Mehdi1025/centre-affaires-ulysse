"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { fadeUp, staggerContainer, drawLine } from "@/lib/animations";

const STATS = [
  { value: 2008, label: "Ouverture du site", animate: true, format: "raw" },
  { value: 65, suffix: "+", label: "Bureaux équipés", animate: true },
  { value: 96, suffix: " %", label: "Taux d'occupation", animate: true },
  { value: "24/7", label: "Accès badgé", animate: false },
] as const;

/**
 * Bande sombre : respiration au milieu de la page crème, et seul endroit où
 * le jaune bannière sert d'accent. Les compteurs montent à l'entrée à l'écran.
 */
export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  /** Léger glissement du filet supérieur : la bande "respire" au passage. */
  const lineX = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      ref={ref}
      id="chiffres"
      className="relative overflow-hidden bg-brand py-24 md:py-32"
    >
      <div className="noise absolute inset-0 opacity-[0.08]" />
      <div className="section-shell relative">
        <motion.div
          variants={staggerContainer(0.1, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
        >
          <motion.div
            variants={drawLine}
            style={{ x: lineX }}
            className="h-px w-full origin-left bg-cream-light/25"
          />
          <motion.div
            variants={fadeUp}
            className="mt-4 flex items-baseline justify-between gap-6"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/50 md:text-[11px]">
              Le site en chiffres
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/35 md:text-[11px]">
              Illzach · 68110
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-12 max-w-3xl font-display text-[clamp(1.75rem,4.4vw,3.25rem)] uppercase leading-[1] tracking-tightest text-cream-light md:mt-16"
          >
            La logistique de côté,
            <span className="block font-serif normal-case italic tracking-normal text-white/90">
              l&apos;attention sur votre activité.
            </span>
          </motion.h2>

          <div className="mt-16 grid gap-px border-t border-cream-light/15 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatItem({
  value,
  suffix = "",
  label,
  animate = false,
  format,
}: {
  value: number | string;
  suffix?: string;
  label: string;
  animate?: boolean;
  format?: string;
}) {
  const counter = useCountUp(typeof value === "number" ? value : 0, {
    duration: 2,
    start: format === "raw" && typeof value === "number" ? value - 24 : 0,
  });

  return (
    <motion.div
      variants={fadeUp}
      className="group border-b border-cream-light/15 py-8 pr-6 sm:border-b-0 sm:border-r sm:last:border-r-0"
    >
      <p className="font-display text-[clamp(2.5rem,6vw,4.25rem)] uppercase leading-none tracking-tightest text-cream-light tabular-nums">
        {animate ? (
          <span ref={counter.ref}>
            {counter.value}
            {suffix}
          </span>
        ) : (
          <>
            {value}
            {suffix}
          </>
        )}
      </p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-light/50 md:text-[11px]">
        {label}
      </p>
    </motion.div>
  );
}
