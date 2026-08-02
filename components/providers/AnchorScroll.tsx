"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/**
 * Intercepte les clics sur les ancres (#...) pour scroller via Lenis
 * au lieu du jump natif (souvent conflictuel avec smooth scroll).
 */
export default function AnchorScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href^='#']");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href || href === "#") return;

      const el = document.querySelector(href);
      if (!el) return;

      e.preventDefault();
      lenis.scrollTo(href, { offset: -100, duration: 1.1 });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return null;
}
