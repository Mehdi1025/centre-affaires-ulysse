"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useCursor } from "@/components/providers/CursorProvider";
import { fadeUp, staggerContainer } from "@/lib/animations";

/** Chaque fiche est un lot réel du bâtiment, décrit comme sur un plan. */
const SPACES = [
  {
    ref: "BP-204",
    name: "Bureau 204",
    kind: "Bureau privatif",
    area: "24 m²",
    seats: "3 — 4",
    exposure: "Sud · lumière du matin",
    status: "Disponible",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=85",
  },
  {
    ref: "CW-01",
    name: "Open space",
    kind: "Coworking",
    area: "180 m²",
    seats: "1 — 20",
    exposure: "Double orientation",
    status: "Postes libres",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85",
  },
  {
    ref: "SR-A",
    name: "Salle A",
    kind: "Salle de réunion",
    area: "32 m²",
    seats: "4 — 12",
    exposure: "Écran 65\" · visio",
    status: "Réservable à l'heure",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=85",
  },
  {
    ref: "SR-B",
    name: "Salle B",
    kind: "Salle de réunion",
    area: "58 m²",
    seats: "12 — 30",
    exposure: "Configuration modulable",
    status: "Réservable à la journée",
    image:
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=1200&q=85",
  },
  {
    ref: "BP-310",
    name: "Plateau 310",
    kind: "Bureau privatif",
    area: "118 m²",
    seats: "12 — 18",
    exposure: "Ouest · vue dégagée",
    status: "Sur demande",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=85",
  },
];

export default function Espaces() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [pinned, setPinned] = useState(false);
  const [travel, setTravel] = useState(0);

  /** Le pin horizontal n'a de sens qu'au pointeur fin et à partir de md. */
  const measure = useCallback(() => {
    const canPin =
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPinned(canPin);

    if (!canPin || !trackRef.current) {
      setTravel(0);
      return;
    }
    const width = trackRef.current.scrollWidth;
    setTravel(Math.max(0, width - window.innerWidth + 64));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });
  const counter = useTransform(scrollYProgress, [0, 1], [1, SPACES.length]);
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    return counter.on("change", (v) => setCurrent(Math.round(v)));
  }, [counter]);

  /** Hauteur de scroll : un pixel scrollé = un pixel parcouru sur la piste. */
  const sectionHeight =
    pinned && travel ? `calc(100vh + ${travel}px)` : "auto";

  return (
    <section
      ref={sectionRef}
      id="espaces"
      className="relative bg-cream-light"
      style={{ height: sectionHeight }}
    >
      <div
        className={
          pinned
            ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden py-16"
            : "py-24"
        }
      >
        {/* En-tête de la galerie */}
        <div className="section-shell mb-8 md:mb-10">
          <div className="h-px w-full bg-ink/20" />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <span className="data-label">Nos lieux — 02 / 04</span>
              <h2 className="mt-3 font-display text-[clamp(2rem,5vw,4rem)] uppercase leading-[0.9] tracking-tightest">
                Les espaces
              </h2>
              <p className="font-serif text-[clamp(1.4rem,3.4vw,2.6rem)] italic leading-none text-ink/80">
                un par un.
              </p>
            </div>

            <div className="flex items-end gap-6">
              <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-muted md:block">
                {pinned ? "Faites défiler →" : "Glissez →"}
              </span>
              <span className="font-mono text-sm tabular-nums text-ink">
                {String(pinned ? current : 1).padStart(2, "0")}
                <span className="text-muted"> / {String(SPACES.length).padStart(2, "0")}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Piste */}
        <div
          className={
            pinned
              ? "relative w-full overflow-hidden"
              : "no-scrollbar relative w-full overflow-x-auto"
          }
          data-lenis-prevent={pinned ? undefined : true}
        >
          <motion.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            variants={staggerContainer(0.09, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10% 0px" }}
            className="flex w-max gap-5 px-5 md:gap-7 md:px-8"
          >
            {SPACES.map((space) => (
              <SpaceCard key={space.ref} space={space} />
            ))}

            {/* Carte finale : l'appel à l'action fait partie de la piste */}
            <div className="flex w-[280px] shrink-0 items-center md:w-[360px]">
              <div className="w-full border border-ink bg-cream p-8">
                <span className="data-label">Rien qui corresponde ?</span>
                <p className="mt-4 font-display text-2xl uppercase leading-[0.95] tracking-tightest">
                  On configure sur mesure
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Cloisons déplaçables, plateaux réunis, poste ponctuel : dites
                  ce qu&apos;il vous faut.
                </p>
                <Link
                  href="#contact"
                  className="link-hover mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]"
                >
                  Parler à l&apos;équipe
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Jauge de progression de la piste */}
        {pinned && (
          <div className="section-shell mt-8">
            <div className="h-px w-full bg-ink/15">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-px origin-left bg-brand"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function SpaceCard({ space }: { space: (typeof SPACES)[number] }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <motion.article
      variants={fadeUp}
      className="group w-[280px] shrink-0 md:w-[360px]"
      onMouseEnter={() => setCursor("text", "Visiter")}
      onMouseLeave={resetCursor}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-card">
        <Image
          src={space.image}
          alt={`${space.name} — ${space.kind}`}
          fill
          sizes="360px"
          className="object-cover transition-transform duration-[1.3s] ease-expo group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />

        <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-light mix-blend-difference">
          {space.ref}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-brand px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
          {space.status}
        </span>
      </div>

      {/* Fiche technique */}
      <div className="mt-5 border-t border-ink pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl uppercase tracking-tight transition-transform duration-700 ease-expo group-hover:translate-x-1">
            {space.name}
          </h3>
          <span className="data-label shrink-0">{space.kind}</span>
        </div>

        <dl className="mt-4 space-y-1.5">
          {[
            ["Surface", space.area],
            ["Postes", space.seats],
            ["Repères", space.exposure],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-1.5"
            >
              <dt className="data-label">{k}</dt>
              <dd className="data-value text-right">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  );
}
