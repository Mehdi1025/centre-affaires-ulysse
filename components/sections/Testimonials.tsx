"use client";

import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "Nous avons emménagé en deux semaines. Open space calme, connexion impeccable et une équipe réactive pour chaque demande.",
    name: "Sophie M.",
    designation: "Directrice · Agence digitale, Illzach",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85",
  },
  {
    quote:
      "Le bureau privatif nous a permis d'accueillir nos clients dans un cadre professionnel sans investir dans des locaux propres.",
    name: "Thomas R.",
    designation: "Fondateur · Cabinet conseil, Mulhouse",
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=85",
  },
  {
    quote:
      "La salle de réunion est réservée en un clic, le parking est un vrai plus. On se concentre enfin sur notre activité.",
    name: "Nadia K.",
    designation: "Responsable RH · PME industrielle",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=85",
  },
  {
    quote:
      "Domiciliation et accueil courrier impeccables. Une adresse prestigieuse à Illzach, à quelques minutes de Mulhouse.",
    name: "Marc L.",
    designation: "Indépendant · Services B2B",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=85",
  },
];

export default function Testimonials() {
  return (
    <section
      id="temoignages"
      className="relative overflow-hidden border-y border-ink/10 bg-cream py-24 md:py-32"
    >
      <div className="plan-columns absolute inset-0 opacity-50" />

      <div className="section-shell relative z-[1]">
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mb-14 md:mb-16"
        >
          <motion.span variants={fadeUp} className="data-label">
            Ils nous font confiance
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-3 font-display text-[clamp(2rem,5vw,3.5rem)] uppercase leading-[0.9] tracking-tightest"
          >
            Témoignages
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 font-serif text-xl italic text-muted md:text-2xl">
            des entreprises installées chez Ulysse.
          </motion.p>
        </motion.div>

        <AnimatedTestimonials testimonials={TESTIMONIALS} autoplay />
      </div>
    </section>
  );
}
