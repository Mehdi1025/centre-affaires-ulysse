import type { Variants, Transition } from "framer-motion";

/**
 * Courbe d'easing "signature" du site — un ease-out expressif façon Awwwards.
 * On la réutilise partout pour garder une cohérence de mouvement.
 */
export const EASE_OUT_EXPO: Transition["ease"] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: Transition["ease"] = [0.65, 0, 0.35, 1];

/**
 * Conteneur qui orchestre l'apparition de ses enfants (stagger).
 * À poser sur un parent `motion.*` avec initial="hidden" whileInView="visible".
 */
export const staggerContainer = (
  stagger = 0.08,
  delayChildren = 0.1
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

/**
 * Une "ligne" masquée qui remonte depuis le bas (effet reveal typographique).
 * À utiliser à l'intérieur d'un conteneur `overflow-hidden`.
 */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  visible: {
    y: "0%",
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
};

/** Fondu + translation verticale douce (blocs de texte, boutons, cartes). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_OUT_EXPO },
  },
};

/** Simple fondu (overlays, halos, éléments d'ambiance). */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.2, ease: EASE_OUT_EXPO } },
};
