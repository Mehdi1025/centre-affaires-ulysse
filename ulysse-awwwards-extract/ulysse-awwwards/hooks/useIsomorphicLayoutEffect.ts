import { useEffect, useLayoutEffect } from "react";

/**
 * useLayoutEffect côté client, useEffect côté serveur.
 * Indispensable pour les animations GSAP (mesures DOM) sans warning SSR.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
