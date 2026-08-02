"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { MarqueeStrip } from "@/components/ui/Marquee";
import { fadeUp } from "@/lib/animations";

/**
 * Interlude visuel — grande photo éditoriale + bandeau défilant.
 * Relie le slider Showcase au manifeste sans rupture de rythme.
 */
export default function Interlude() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", reduce ? "0%" : "8%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1 : 1.02]);

  return (
    <section ref={ref} className="relative bg-cream">
      <div className="section-shell py-10 md:py-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-8% 0px" }}
          variants={fadeUp}
          className="mb-6 flex items-baseline justify-between gap-4"
        >
          <span className="data-label">Le lieu — Illzach</span>
          <span className="data-label hidden sm:block">48.7726° N · 7.3389° E</span>
        </motion.div>

        <div className="relative aspect-[16/8] overflow-hidden md:aspect-[2.2/1]">
          <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=85"
              alt="Centre d'Affaires Ulysse — espaces de travail à Illzach"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>

          <div className="absolute inset-0 bg-gradient-to-t from-cream/80 via-cream/10 to-transparent" />
          <div className="noise absolute inset-0 opacity-[0.04]" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-10">
            <p className="max-w-sm font-serif text-xl italic leading-snug text-ink md:text-2xl">
              Quatre minutes de Mulhouse. Un cadre pensé pour travailler sereinement.
            </p>
            <span className="data-label hidden shrink-0 md:block">Réf. CAU-01</span>
          </div>
        </div>
      </div>

      <MarqueeStrip className="border-t-0" />
    </section>
  );
}
