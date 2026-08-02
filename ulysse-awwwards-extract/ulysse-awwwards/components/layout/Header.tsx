"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { useCursor } from "@/components/providers/CursorProvider";
import SubNav from "./SubNav";
import { EASE_CURTAIN, EASE_OUT_EXPO } from "@/lib/animations";

const LEFT_NAV = [
  { label: "Espaces", href: "#espaces" },
  { label: "Services", href: "#solutions" },
  { label: "Atouts", href: "#atouts" },
];

const RIGHT_NAV = [
  { label: "Le lieu", href: "#manifeste" },
  { label: "Chiffres", href: "#chiffres" },
];

const MOBILE_NAV = [
  { label: "Espaces", href: "#espaces", meta: "5 lots" },
  { label: "Services", href: "#solutions", meta: "4 formules" },
  { label: "Le lieu", href: "#manifeste", meta: "Manifeste" },
  { label: "Atouts", href: "#atouts", meta: "Inclus" },
  { label: "Contact", href: "#contact", meta: "Visite" },
];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const { setCursor, resetCursor } = useCursor();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // On masque le header en descente, on le rend en remontée.
    setHidden(y > 220 && y > prev);
  });

  // Verrouillage du scroll quand le menu plein écran est ouvert.
  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Bandeau d'annonce */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative z-[55] bg-banner px-4 py-2.5 text-center"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink md:text-[11px]">
          Plateau 118 m² disponible — Illzach, à 4 min de Mulhouse
        </span>
      </motion.div>

      <motion.header
        animate={{ y: hidden && !open ? "-105%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className={`sticky top-0 z-50 border-b transition-colors duration-500 ${
          scrolled
            ? "border-ink/10 bg-cream/85 backdrop-blur-xl"
            : "border-transparent bg-cream"
        }`}
      >
        <div className="mx-auto grid max-w-shell grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 md:px-8 md:py-5">
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
            {LEFT_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="link-hover font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
                onMouseEnter={() => setCursor("hover")}
                onMouseLeave={resetCursor}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="lg:hidden" />

          <Link
            href="#accueil"
            aria-label="Centre d'Affaires Ulysse — retour en haut"
            className="group text-center font-display leading-[0.82] tracking-tightest"
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
          >
            <span className="block overflow-hidden text-2xl md:text-3xl">
              <span className="block transition-transform duration-700 ease-expo group-hover:-translate-y-0.5">
                ULY
              </span>
            </span>
            <span className="block overflow-hidden text-2xl md:text-3xl">
              <span className="block transition-transform duration-700 ease-expo group-hover:translate-y-0.5">
                SSE
              </span>
            </span>
          </Link>

          <div className="flex items-center justify-end gap-5 md:gap-7">
            <nav className="hidden items-center gap-7 lg:flex">
              {RIGHT_NAV.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="link-hover font-mono text-[11px] uppercase tracking-[0.16em] text-ink/70 transition-colors hover:text-ink"
                  onMouseEnter={() => setCursor("hover")}
                  onMouseLeave={resetCursor}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="#contact"
              className="btn-solid hidden sm:inline-flex"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              Réserver une visite
            </Link>

            {/* Déclencheur du menu plein écran */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="relative z-[110] flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden"
              onMouseEnter={() => setCursor("hover")}
              onMouseLeave={resetCursor}
            >
              <span
                className={`block h-px w-6 bg-ink transition-transform duration-500 ease-expo ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-ink transition-transform duration-500 ease-expo ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: EASE_CURTAIN }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 pb-8 pt-24 lg:hidden"
        >
          <div className="noise absolute inset-0 opacity-[0.08]" />

          <nav className="relative" aria-label="Navigation mobile">
            {MOBILE_NAV.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="group flex items-baseline justify-between gap-4 border-b border-cream-light/15 py-5"
              >
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.8,
                      ease: EASE_OUT_EXPO,
                      delay: 0.2 + i * 0.06,
                    }}
                    className="block font-display text-[13vw] uppercase leading-[0.95] tracking-tightest text-cream-light"
                  >
                    {item.label}
                  </motion.span>
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-light/45">
                  {item.meta}
                </span>
              </Link>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: EASE_OUT_EXPO }}
            className="relative"
          >
            <Link
              href="#contact"
              onClick={onClose}
              className="flex w-full items-center justify-center bg-banner py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
            >
              Réserver une visite
            </Link>
            <div className="mt-6 flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cream-light/50">
              <span>9 avenue d&apos;Italie — 68110 Illzach</span>
              <a href="tel:+33389525200" className="text-cream-light">
                03 89 52 52 00
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function HeroSubNav() {
  const { scrollYProgress } = useScroll();
  /** La pilule s'efface en fin de page : le footer garde ses propres liens. */
  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.86, 0.94], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.86, 0.94], [0, 40]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none fixed bottom-6 left-1/2 z-40 hidden w-full max-w-3xl -translate-x-1/2 justify-center px-4 md:flex"
    >
      <SubNav className="pointer-events-auto" />
    </motion.div>
  );
}
