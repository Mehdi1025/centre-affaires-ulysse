"use client";

import { motion } from "framer-motion";
import ScrubText from "@/components/ui/ScrubText";
import { fadeUp, staggerContainer, drawLine } from "@/lib/animations";

const MANIFESTO =
  "Un bureau n'est pas une surface. C'est une adresse qu'on donne, une porte qui ferme, une salle libre à quinze heures, un parking qui ne vous fait pas tourner. Depuis 2008, nous gérons ces détails pour que vous n'ayez plus à y penser.";

/**
 * Manifeste — le seul moment de la page où le texte se lit au rythme du
 * scroll. Effet unique, donc mémorable.
 */
export default function Manifesto() {
  return (
    <section
      id="manifeste"
      className="relative overflow-hidden bg-cream py-24 md:py-36"
    >
      <div className="plan-columns absolute inset-0 z-0" />

      <div className="section-shell relative z-[1]">
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-12% 0px" }}
        >
          <motion.div
            variants={drawLine}
            className="h-px w-full origin-left bg-ink/20"
          />
          <motion.div
            variants={fadeUp}
            className="mb-12 mt-4 flex items-baseline justify-between gap-6 md:mb-16"
          >
            <span className="data-label">Manifeste</span>
            <span className="data-label">§ 01</span>
          </motion.div>
        </motion.div>

        <ScrubText
          text={MANIFESTO}
          className="max-w-5xl font-display text-[clamp(1.5rem,4.2vw,3.25rem)] uppercase leading-[1.12] tracking-tight text-ink"
        />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 max-w-md font-serif text-xl italic leading-snug text-muted md:text-2xl"
        >
          — L&apos;équipe du Centre d&apos;Affaires Ulysse
        </motion.p>
      </div>
    </section>
  );
}
