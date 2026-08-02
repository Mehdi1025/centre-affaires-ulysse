"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_CURTAIN, EASE_OUT_EXPO } from "@/lib/animations";

const LETTERS = ["U", "L", "Y", "S", "S", "E"];
/** Durée totale du comptage, en ms. */
const COUNT_MS = 1600;

/**
 * Preloader
 * --------------------------------------------------------------------------
 * Le rideau reprend le vocabulaire du lieu : une adresse, un indice de
 * remplissage qui monte, puis l'ouverture. Deux panneaux se séparent
 * verticalement pour révéler la page — pas un simple fondu.
 */
export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - t0) / COUNT_MS, 1);
      // Ease-out quart : le compteur ralentit à l'approche de 100.
      const eased = 1 - Math.pow(1 - p, 4);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else if (!done.current) {
        done.current = true;
        setTimeout(() => setLeaving(true), 240);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leaving && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-brand px-5 py-6 md:px-8 md:py-8"
          exit={{ opacity: 1 }}
          transition={{ duration: 1.3 }}
          aria-hidden
        >
          <div className="noise absolute inset-0 opacity-[0.09]" />

          {/* Panneaux du rideau : ils se séparent au départ */}
          <motion.div
            className="absolute inset-x-0 top-0 z-[2] h-1/2 bg-brand"
            initial={{ y: 0 }}
            exit={{ y: "-101%" }}
            transition={{ duration: 1, ease: EASE_CURTAIN, delay: 0.15 }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 z-[2] h-1/2 bg-brand"
            initial={{ y: 0 }}
            exit={{ y: "101%" }}
            transition={{ duration: 1, ease: EASE_CURTAIN, delay: 0.15 }}
          />

          <motion.div
            className="relative z-[3] flex h-full flex-col justify-between"
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/50">
                9 avenue d&apos;Italie — 68110 Illzach
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/50">
                Depuis 2008
              </span>
            </div>

            <div className="flex items-end justify-between gap-8">
              <h1 className="flex font-display text-[clamp(3rem,13vw,10rem)] uppercase leading-[0.82] tracking-tightest text-cream-light">
                {LETTERS.map((l, i) => (
                  <span key={i} className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.9,
                        ease: EASE_OUT_EXPO,
                        delay: 0.12 + i * 0.055,
                      }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <span className="shrink-0 font-mono text-[clamp(1.75rem,6vw,4rem)] leading-none tracking-tight text-white tabular-nums">
                {String(progress).padStart(3, "0")}
              </span>
            </div>

            {/* Jauge de chargement */}
            <div className="mt-6">
              <div className="h-px w-full bg-cream-light/15">
                <motion.div
                  className="h-px origin-left bg-white"
                  style={{ scaleX: progress / 100 }}
                />
              </div>
              <div className="mt-3 flex justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/40">
                  Ouverture des portes
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-cream-light/40">
                  Bureaux · Coworking · Domiciliation
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
