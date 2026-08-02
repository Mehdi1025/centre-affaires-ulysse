"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import MaskText from "@/components/ui/MaskText";
import MagneticButton from "@/components/ui/MagneticButton";
import { fadeUp, fadeIn, staggerContainer, EASE_OUT_EXPO } from "@/lib/animations";

/**
 * Hero — Centre d'Affaires Ulysse
 * --------------------------------------------------------------------------
 * Composition :
 *   1. Ambiance de fond animée (halo "aurora" + grain) avec parallaxe au scroll
 *   2. Eyebrow + titre révélé ligne par ligne (MaskText)
 *   3. Sous-titre en fondu montant
 *   4. CTA magnétique
 *   5. Indicateur de scroll + méta-localisation
 *
 * Pour une vidéo de fond : décommenter le bloc <video> plus bas et retirer
 * (ou garder par-dessus) le halo animé.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Parallaxe : le fond bouge plus lentement que le contenu au scroll.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-ink"
    >
      {/* ---------------------------------------------------------------- */}
      {/* 1. AMBIANCE DE FOND (parallaxe)                                    */}
      {/* ---------------------------------------------------------------- */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10">
        {/*
        // --- Option vidéo de fond (subtile) ---
        <video
          autoPlay muted loop playsInline
          className="h-full w-full object-cover opacity-40"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        */}

        {/* Halos "aurora" en mouvement lent */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 2, ease: EASE_OUT_EXPO }}
          className="absolute left-1/2 top-[-20%] h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-accent/30 blur-[120px]"
        />
        <div className="aurora absolute bottom-[-10%] left-[10%] h-[45vh] w-[45vh] rounded-full bg-accent/20 blur-[120px]" />
        <div className="aurora-slow absolute right-[5%] top-[20%] h-[40vh] w-[40vh] rounded-full bg-white/5 blur-[110px]" />

        {/* Grain + vignette pour la texture "premium" */}
        <div className="noise absolute inset-0 opacity-[0.05]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_40%,rgba(0,0,0,0.7)_100%)]" />
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* 2. CONTENU                                                        */}
      {/* ---------------------------------------------------------------- */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-7xl px-6 md:px-10"
      >
        {/* Eyebrow */}
        <motion.div
          variants={staggerContainer(0.06, 0.2)}
          initial="hidden"
          animate="visible"
          className="mb-8 flex items-center gap-3"
        >
          <motion.span
            variants={fadeIn}
            className="h-px w-10 bg-offwhite/40"
          />
          <motion.span
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-[0.28em] text-offwhite/60"
          >
            Business Center — Mulhouse / Illzach
          </motion.span>
        </motion.div>

        {/* Titre révélé ligne par ligne */}
        <h1 className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.03em] text-offwhite">
          <MaskText
            as="span"
            animateOnMount
            stagger={0.12}
            delay={0.35}
            lines={["Votre espace.", "Votre réussite."]}
          />
          <MaskText
            as="span"
            animateOnMount
            stagger={0.12}
            delay={0.6}
            className="text-offwhite/50"
            lines={["Au cœur de Mulhouse."]}
          />
        </h1>

        {/* Sous-titre + CTA */}
        <motion.div
          variants={staggerContainer(0.12, 1)}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between"
        >
          <motion.p
            variants={fadeUp}
            className="max-w-md text-balance text-base leading-relaxed text-offwhite/70 md:text-lg"
          >
            Bureaux privés, coworking, salles de réunion et domiciliation.
            Une adresse premium, pensée pour la performance de votre entreprise.
          </motion.p>

          <motion.div variants={fadeUp}>
            <MagneticButton href="#contact">
              Réserver une visite
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </MagneticButton>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ---------------------------------------------------------------- */}
      {/* 3. BAS DE HERO : scroll indicator + localisation                  */}
      {/* ---------------------------------------------------------------- */}
      <motion.div
        variants={staggerContainer(0.1, 1.4)}
        initial="hidden"
        animate="visible"
        className="mx-auto mt-16 flex w-full max-w-7xl items-end justify-between px-6 md:absolute md:bottom-8 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:px-10"
      >
        <motion.div
          variants={fadeUp}
          className="flex items-center gap-2 text-xs uppercase tracking-widest text-offwhite/50"
        >
          <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Espace Ulysse — Illzach (68)</span>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="hidden items-center gap-3 text-xs uppercase tracking-widest text-offwhite/50 md:flex"
        >
          <span>Défiler</span>
          <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-offwhite/25 p-1">
            <motion.span
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-offwhite/70"
            />
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
