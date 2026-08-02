import type { Variants } from "framer-motion";

/** Cubic-bezier tuple réutilisable dans les transitions Framer Motion. */
type CubicBezier = [number, number, number, number];

/** Courbe signature du site — ease-out expressif. */
export const EASE_OUT_EXPO: CubicBezier = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: CubicBezier = [0.65, 0, 0.35, 1];
/** Courbe "rideau" pour les masques et clip-paths. */
export const EASE_CURTAIN: CubicBezier = [0.76, 0, 0.24, 1];

/** Conteneur qui orchestre l'apparition de ses enfants (stagger). */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0.1
): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Ligne masquée qui remonte depuis le bas (reveal typographique). */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
};

/** Fondu + translation verticale douce. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

/** Fondu simple (overlays, halos). */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: EASE_OUT_EXPO } },
};

/**
 * Reveal d'image par clip-path : le visuel se dévoile du bas vers le haut
 * pendant que le contenu interne se dé-zoome légèrement (effet "rideau").
 */
export const clipReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.3, ease: EASE_CURTAIN },
  },
};

/** Contre-zoom appliqué à l'image à l'intérieur d'un clipReveal. */
export const counterScale: Variants = {
  hidden: { scale: 1.28 },
  visible: {
    scale: 1,
    transition: { duration: 1.5, ease: EASE_CURTAIN },
  },
};

/** Trait de séparation qui se dessine. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: EASE_OUT_EXPO },
  },
};
