"use client";

import { ReactNode, useEffect, useRef } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// On enregistre ScrollTrigger une seule fois côté client.
gsap.registerPlugin(ScrollTrigger);

/**
 * SmoothScrollProvider
 * --------------------------------------------------------------------------
 * Enveloppe l'app avec Lenis (smooth scroll) et branche son RAF sur le ticker
 * GSAP. C'est LA bonne façon de faire cohabiter Lenis + ScrollTrigger :
 *   - `autoRaf: false`  -> on désactive la boucle interne de Lenis
 *   - `gsap.ticker`     -> on pilote Lenis avec l'horloge de GSAP (1 seule RAF)
 *   - `lenis.on('scroll', ScrollTrigger.update)` -> ScrollTrigger reste synchro
 *
 * Ce composant est "use client" ; on le monte dans le layout (Server Component).
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    // 1) ScrollTrigger se met à jour à chaque frame de scroll Lenis.
    lenis.on("scroll", ScrollTrigger.update);

    // 2) GSAP pilote le RAF de Lenis (temps en ms).
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        duration: 1.2, // inertie du scroll
        lerp: 0.1, // fluidité (plus bas = plus "lourd")
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      }}
    >
      {children}
    </ReactLenis>
  );
}
