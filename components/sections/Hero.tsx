"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useIntro } from "@/components/providers/IntroProvider";
import { useCursor } from "@/components/providers/CursorProvider";
import MaskText from "@/components/ui/MaskText";
import { fadeUp, staggerContainer, EASE_CURTAIN } from "@/lib/animations";

/** Repères du lieu, en langage de plan : c'est la matière du centre d'affaires. */
const SPECS = [
  { k: "Adresse", v: "9 av. d'Italie, Illzach" },
  { k: "Surfaces", v: "10 — 120 m²" },
  { k: "Accès", v: "24 h / 24 · 7 j / 7" },
  { k: "En service", v: "Depuis 2008" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { ready } = useIntro();
  const { setCursor, resetCursor } = useCursor();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bandY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const bandScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.14]);
  const specsY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-40%"]);

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative overflow-hidden bg-cream pb-16 pt-8 md:pb-20 md:pt-10"
    >
      <div className="plan-grid absolute inset-0 z-0" />
      <div className="noise absolute inset-0 z-[1]" />

      <div className="section-shell relative z-[2]">
        {/* Ligne de service au-dessus du titre */}
        <motion.div
          variants={staggerContainer(0.06, 0.05)}
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
          className="mb-6 flex items-baseline justify-between gap-6 md:mb-8"
        >
          <motion.span variants={fadeUp} className="data-label">
            Centre d&apos;affaires — Illzach · Mulhouse
          </motion.span>
          <motion.span variants={fadeUp} className="data-label hidden md:block">
            48.7726° N — 7.3389° E
          </motion.span>
        </motion.div>

        {/* ——— TITRE : ligne 1 ——— */}
        <h1 className="font-display uppercase leading-[0.82] tracking-tightest text-[clamp(3.25rem,15vw,12rem)]">
          <MaskText
            as="span"
            animateOnMount
            play={ready}
            stagger={0.1}
            delay={0.05}
            lines={["Votre"]}
          />
        </h1>

        {/* ——— BANDE VISUELLE encastrée dans le titre ———
            C'est la signature du héros : le lieu s'intercale physiquement
            entre les deux mots, comme un plan glissé dans une maquette. */}
        <motion.div
          initial={{ clipPath: "inset(50% 0% 50% 0%)" }}
          animate={
            ready
              ? { clipPath: "inset(0% 0% 0% 0%)" }
              : { clipPath: "inset(50% 0% 50% 0%)" }
          }
          transition={{ duration: 1.4, ease: EASE_CURTAIN, delay: 0.25 }}
          className="relative my-3 h-[34vw] max-h-[360px] min-h-[150px] w-full overflow-hidden md:my-4"
          onMouseEnter={() => setCursor("text", "Visiter")}
          onMouseLeave={resetCursor}
        >
          <motion.div
            style={{ y: bandY, scale: bandScale }}
            className="absolute inset-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=85"
              alt="Open space du Centre d'Affaires Ulysse à Illzach"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-ink/10" />

          {/* Repères de plan posés sur la bande */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/85">
              Open space — Niveau 1
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/85">
              Réf. CW-01
            </span>
          </div>
        </motion.div>

        {/* ——— TITRE : ligne 2, en contrepoint serif ——— */}
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <p className="font-serif italic leading-[0.85] tracking-normal text-[clamp(3.25rem,15vw,12rem)]">
            <MaskText
              as="span"
              animateOnMount
              play={ready}
              stagger={0.1}
              delay={0.45}
              lines={["Espace"]}
            />
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE_CURTAIN, delay: 1 }}
            className="mb-2 max-w-sm"
          >
            <p className="text-[15px] leading-relaxed text-muted">
              Bureaux privatifs, coworking et domiciliation à quatre minutes de
              Mulhouse. Vous emménagez, on s&apos;occupe du reste.
            </p>
            <Link
              href="#espaces"
              className="btn-fill mt-6 w-full sm:w-auto"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Voir les espaces disponibles
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </motion.div>
        </div>

        {/* ——— TABLEAU DE REPÈRES ——— */}
        <motion.dl
          style={{ y: specsY }}
          variants={staggerContainer(0.08, 0.15)}
          initial="hidden"
          animate={ready ? "visible" : "hidden"}
          className="mt-12 grid grid-cols-2 gap-px border border-ink/15 bg-ink/15 md:mt-16 md:grid-cols-4"
        >
          {SPECS.map((s) => (
            <motion.div
              key={s.k}
              variants={fadeUp}
              className="bg-white p-5 transition-colors duration-500 hover:bg-cream-light md:p-6"
            >
              <dt className="data-label">{s.k}</dt>
              <dd className="mt-2 font-display text-sm uppercase tracking-tight md:text-base">
                {s.v}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
