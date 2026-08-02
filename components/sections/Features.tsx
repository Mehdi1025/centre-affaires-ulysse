"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Wifi, ShieldCheck, Car, CalendarRange, Coffee, Printer } from "lucide-react";
import SectionIntro from "@/components/ui/SectionIntro";
import { fadeUp, staggerContainer, EASE_OUT_EXPO } from "@/lib/animations";

const FEATURES = [
  {
    icon: Wifi,
    title: "Fibre optique dédiée",
    description:
      "Ligne symétrique par lot. Les visios ne coupent pas quand le voisin téléverse.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },
  {
    icon: ShieldCheck,
    title: "Accès badgé 24/7",
    description:
      "Badge nominatif, vidéosurveillance des parties communes, alarme reliée.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  },
  {
    icon: Car,
    title: "Parking gratuit",
    description:
      "Places sur site, sans réservation. A35 et A36 à quatre minutes.",
    image:
      "https://images.unsplash.com/photo-1470224114660-3f6686c562eb?w=800&q=80",
  },
  {
    icon: CalendarRange,
    title: "Engagement court",
    description:
      "Contrats au mois. Vous grandissez, vous changez de lot : pas de pénalité.",
    image:
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80",
  },
  {
    icon: Coffee,
    title: "Espace détente",
    description:
      "Cuisine équipée, café en accès libre, terrasse aux beaux jours.",
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80",
  },
  {
    icon: Printer,
    title: "Services au quotidien",
    description:
      "Impression, courrier, accueil des visiteurs, ménage compris.",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80",
  },
];

/**
 * Grille des prestations. Au survol, la vignette correspondante apparaît en
 * médaillon : on montre le lieu au lieu de l'énumérer.
 */
export default function Features() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="atouts"
      className="relative overflow-hidden border-y border-ink/10 bg-cream py-24 md:py-32"
    >
      <div className="section-shell">
        <SectionIntro
          eyebrow="Pourquoi Ulysse"
          index="03 / 04"
          title={["Ce qui est", "compris"]}
          accent="sans supplément."
          description="Les détails qui font qu'un bureau se travaille au lieu de se subir."
        />

        <div className="relative">
          <motion.div
            variants={staggerContainer(0.07, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px" }}
            className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3"
          >
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="group relative bg-cream-light p-7 transition-colors duration-500 hover:bg-cream md:p-9"
              >
                <div className="mb-7 flex items-start justify-between">
                  <f.icon
                    className="h-6 w-6 transition-transform duration-700 ease-expo group-hover:-translate-y-0.5"
                    strokeWidth={1.25}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display text-base uppercase leading-snug tracking-tight md:text-lg">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.description}
                </p>

                {/* Filet qui se dessine au survol */}
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-700 ease-expo group-hover:scale-x-100" />
              </motion.div>
            ))}
          </motion.div>

          {/* Médaillon : visible seulement au pointeur fin */}
          <div className="pointer-events-none absolute -right-4 -top-24 hidden lg:block">
            <AnimatePresence mode="wait">
              {active !== null && (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="relative h-[180px] w-[260px] overflow-hidden border border-ink"
                >
                  <Image
                    src={FEATURES[active].image}
                    alt=""
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
