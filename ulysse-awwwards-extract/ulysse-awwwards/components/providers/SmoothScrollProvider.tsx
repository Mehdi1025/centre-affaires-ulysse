"use client";

import { ReactNode, useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";

/**
 * Smooth scroll via Lenis (autoRaf natif).
 * GSAP ScrollTrigger retiré : non utilisé sur le site, et la double boucle
 * RAF (Lenis + gsap.ticker) provoquait saccades / blocages à la molette.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setEnabled(false);
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.2,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
