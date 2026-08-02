"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import Marquee from "@/components/ui/Marquee";
import { useCursor } from "@/components/providers/CursorProvider";
import { fadeUp, staggerContainer } from "@/lib/animations";

const COLUMNS = [
  {
    title: "Espaces",
    links: [
      { label: "Bureaux privatifs", href: "#solutions" },
      { label: "Coworking", href: "#solutions" },
      { label: "Salles de réunion", href: "#solutions" },
      { label: "Domiciliation", href: "#solutions" },
    ],
  },
  {
    title: "Le lieu",
    links: [
      { label: "Manifeste", href: "#manifeste" },
      { label: "Prestations incluses", href: "#atouts" },
      { label: "Chiffres", href: "#chiffres" },
      { label: "Réserver une visite", href: "#contact" },
    ],
  },
];

export default function Footer() {
  const { setCursor, resetCursor } = useCursor();

  return (
    <footer id="apropos" className="relative overflow-hidden bg-cream">
      <Marquee />

      <div className="section-shell pb-8 pt-20 md:pt-24">
        <motion.div
          variants={staggerContainer(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid gap-12 md:grid-cols-[1.2fr_repeat(2,minmax(0,0.7fr))] md:gap-8"
        >
          {/* Coordonnées */}
          <motion.div variants={fadeUp}>
            <p className="data-label">Centre d&apos;Affaires Ulysse</p>
            <address className="mt-5 not-italic">
              <span className="block font-display text-lg uppercase leading-snug tracking-tight">
                9 avenue d&apos;Italie
                <br />
                68110 Illzach
              </span>
              <a
                href="tel:+33389525200"
                className="link-hover mt-4 inline-block font-mono text-sm tracking-[0.08em]"
                onMouseEnter={() => setCursor("hover")}
                onMouseLeave={resetCursor}
              >
                03 89 52 52 00
              </a>
            </address>

            <a
              href="https://maps.google.com/?q=9+avenue+d'Italie+68110+Illzach"
              target="_blank"
              rel="noreferrer"
              className="link-hover mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Itinéraire
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          </motion.div>

          {COLUMNS.map((col) => (
            <motion.nav key={col.title} variants={fadeUp} aria-label={col.title}>
              <p className="data-label">{col.title}</p>
              <ul className="mt-5 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="link-hover text-sm text-muted transition-colors hover:text-ink"
                      onMouseEnter={() => setCursor("hover")}
                      onMouseLeave={resetCursor}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </motion.div>

        {/* Wordmark évidé : il se remplit au survol, seul geste ludique du pied de page */}
        <div className="mt-16 md:mt-20">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setCursor("text", "Ulysse")}
            onMouseLeave={resetCursor}
            className="wordmark-outline select-none text-center font-display uppercase leading-[0.78] tracking-tightest"
            style={{ fontSize: "clamp(4rem,17vw,15rem)" }}
          >
            Ulysse
          </motion.p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            © {new Date().getFullYear()} Centre d&apos;Affaires Ulysse — Tous
            droits réservés
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="link-hover font-mono text-[10px] uppercase tracking-[0.18em] text-muted hover:text-ink"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Mentions légales
            </Link>
            <Link
              href="#"
              className="link-hover font-mono text-[10px] uppercase tracking-[0.18em] text-muted hover:text-ink"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Confidentialité
            </Link>
            <Link
              href="#accueil"
              aria-label="Remonter en haut de page"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink transition-colors duration-500 hover:bg-brand hover:text-white hover:border-brand"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
