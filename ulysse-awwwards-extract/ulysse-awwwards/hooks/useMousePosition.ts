"use client";

import { useEffect, useState } from "react";

/**
 * Retourne la position courante de la souris (clientX / clientY).
 * Utile pour des effets ponctuels (spotlight, tilt manuel, etc.).
 * Pour le curseur global, on passe plutôt par <CursorProvider />.
 */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e: MouseEvent) =>
      setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return position;
}
