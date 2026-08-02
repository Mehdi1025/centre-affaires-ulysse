"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import SectionIntro from "@/components/ui/SectionIntro";
import { EASE_OUT_EXPO } from "@/lib/animations";

/**
 * Les références ne sont pas décoratives : ce sont les codes de lot utilisés
 * en interne pour désigner les surfaces. On les affiche telles quelles.
 */
const SOLUTIONS = [
  {
    ref: "BP · 10—120",
    title: "Bureaux privatifs",
    lede: "Fermés, lumineux, modulables",
    description:
      "De la pièce individuelle au plateau de 120 m². Cloisonnement modifiable, mobilier possible, ligne fibre dédiée. Vous fermez la porte : c'est chez vous.",
    facts: ["10 à 120 m²", "Bail flexible", "Clé et badge nominatifs"],
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1400&q=85",
  },
  {
    ref: "CW · 01",
    title: "Coworking",
    lede: "Poste fixe ou nomade",
    description:
      "Un open space calme, pensé pour travailler plutôt que pour être vu. Café inclus, imprimante à l'étage, casier personnel si vous laissez du matériel.",
    facts: ["Poste dès 1 jour", "Fibre optique", "Casier et courrier"],
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1400&q=85",
  },
  {
    ref: "SR · A—B",
    title: "Salles de réunion",
    lede: "De 4 à 30 personnes",
    description:
      "Deux salles équipées écran, visio et paperboard. Réservables à l'heure ou à la journée, y compris si vous n'êtes pas résident.",
    facts: ["4 à 30 places", "Écran et visio", "Réservation à l'heure"],
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1400&q=85",
  },
  {
    ref: "DM · 68110",
    title: "Domiciliation & stockage",
    lede: "Une adresse, un local",
    description:
      "Adresse commerciale à Illzach, réception et réexpédition du courrier, agrément préfectoral. Box de stockage sur site si vos cartons débordent.",
    facts: ["Agrément préfecture", "Courrier réexpédié", "Stockage sur place"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=85",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="relative bg-cream pb-24 pt-24 md:pb-32 md:pt-32"
    >
      <motion.span
        style={{ y: reduce ? 0 : wordY }}
        aria-hidden
        className="bg-word opacity-[0.05]"
      >
        Services
      </motion.span>

      <div className="section-shell relative">
        <SectionIntro
          eyebrow="Notre offre"
          index="01 / 04"
          title={["Quatre façons", "de s'installer"]}
          accent="ici."
          description="Quatre formules, un seul bâtiment. On passe de l'une à l'autre sans déménager."
        />
      </div>

      {/* Cartes empilées : chaque fiche se cale sous le header puis laisse la
          suivante glisser par-dessus. Le geste dit ce qu'il fait — un dossier
          de lots qu'on feuillette. */}
      <div className="section-shell relative">
        {SOLUTIONS.map((item, i) => (
          <Card key={item.ref} item={item} index={i} still={!!reduce} />
        ))}
      </div>
    </section>
  );
}

function Card({
  item,
  index,
  still,
}: {
  item: (typeof SOLUTIONS)[number];
  index: number;
  still: boolean;
}) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      className="group sticky border border-ink bg-cream-light"
      style={{
        top: still ? "auto" : `calc(var(--header-h) + ${index * 14}px)`,
        marginBottom: still ? "1.5rem" : "2.5rem",
        zIndex: index + 1,
      }}
      onMouseEnter={() => setCursor("text", "Détails")}
      onMouseLeave={resetCursor}
    >
      <div className="grid md:grid-cols-[1.05fr_1fr]">
        {/* Texte */}
        <div className="order-2 flex flex-col justify-between p-6 md:order-1 md:p-10 lg:p-12">
          <div>
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
              <span className="data-label">Réf. {item.ref}</span>
              <span className="data-label">{item.lede}</span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(1.65rem,3.4vw,2.75rem)] uppercase leading-[0.95] tracking-tightest">
              {item.title}
            </h3>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              {item.description}
            </p>
          </div>

          <div className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {item.facts.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-ink/25 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70"
                >
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="#contact"
              className="link-hover mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]"
            >
              Demander une visite
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>

        {/* Visuel */}
        <div className="relative order-1 aspect-[16/11] overflow-hidden border-b border-ink md:order-2 md:aspect-auto md:border-b-0 md:border-l">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/10" />
        </div>
      </div>
    </motion.article>
  );
}
