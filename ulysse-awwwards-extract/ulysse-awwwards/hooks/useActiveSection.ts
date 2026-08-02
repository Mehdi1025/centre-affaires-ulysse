"use client";

import { useEffect, useState } from "react";

/** Ordre DOM — la détection prend la dernière section franchie. */
const SECTIONS = [
  "#manifeste",
  "#solutions",
  "#espaces",
  "#atouts",
  "#chiffres",
  "#contact",
];

export function useActiveSection(fallback = "#manifeste") {
  const [active, setActive] = useState(fallback);

  useEffect(() => {
    const update = () => {
      const offset = window.innerHeight * 0.35;
      let current = fallback;

      for (const id of SECTIONS) {
        const el = document.querySelector(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) current = id;
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [fallback]);

  return active;
}
