"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLenis } from "lenis/react";
import Preloader from "@/components/ui/Preloader";

type IntroState = {
  /** true dès que le rideau d'ouverture est levé : le héros peut jouer. */
  ready: boolean;
};

const IntroContext = createContext<IntroState>({ ready: true });

/**
 * IntroProvider
 * --------------------------------------------------------------------------
 * Séquence d'ouverture : le scroll est verrouillé, le compteur monte de 000 à
 * 100 pendant que le nom se compose, puis le rideau se lève. Le héros
 * n'entame ses reveals qu'à ce moment précis — un seul mouvement orchestré
 * plutôt que deux animations concurrentes.
 *
 * L'intro ne joue qu'une fois par session (sessionStorage) et est totalement
 * court-circuitée si l'utilisateur a demandé moins d'animations.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const lenis = useLenis();
  const [shouldPlay, setShouldPlay] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("ulysse:intro") === "done";

    if (reduce || seen) {
      setShouldPlay(false);
      setReady(true);
      return;
    }

    setShouldPlay(true);
    document.documentElement.dataset.intro = "playing";
  }, []);

  // Verrouillage du scroll pendant l'intro.
  useEffect(() => {
    if (!lenis) return;
    if (shouldPlay && !ready) {
      lenis.stop();
      window.scrollTo(0, 0);
    } else {
      lenis.start();
    }
  }, [lenis, shouldPlay, ready]);

  const handleComplete = () => {
    sessionStorage.setItem("ulysse:intro", "done");
    delete document.documentElement.dataset.intro;
    setReady(true);
  };

  const value = useMemo(() => ({ ready }), [ready]);

  return (
    <IntroContext.Provider value={value}>
      {/* Voile posé dès le premier rendu : sans lui, la page apparaîtrait une
          fraction de seconde avant que le rideau ne se monte. Pour un visiteur
          qui revient, il se dissipe en fondu au lieu de disparaître net. */}
      {shouldPlay !== true && (
        <div
          aria-hidden
          className={`pointer-events-none fixed inset-0 z-[201] bg-brand transition-opacity duration-500 ease-out ${
            shouldPlay === null ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      {shouldPlay && <Preloader onComplete={handleComplete} />}
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
