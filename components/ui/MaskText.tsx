"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { staggerContainer, maskUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

type MaskTextProps = {
  /** Chaque entrée = une ligne. Le retour à la ligne est donc contrôlé. */
  lines: string[];
  className?: string;
  /** Élément de rendu ("h1", "h2", "p"...). */
  as?: keyof React.JSX.IntrinsicElements;
  /** Décalage entre chaque ligne. */
  stagger?: number;
  delay?: number;
  /** true = joue au montage ; false = joue quand la section entre à l'écran. */
  animateOnMount?: boolean;
  /**
   * Utilisé avec animateOnMount : tant que play est false, le texte reste
   * masqué. Passer à true déclenche le reveal (ex. fin du rideau d'intro).
   */
  play?: boolean;
};

/**
 * MaskText
 * --------------------------------------------------------------------------
 * Chaque ligne est enfermée dans un conteneur `overflow-hidden` et remonte
 * depuis le bas avec un léger stagger. Une ligne = une entrée du tableau,
 * pour un contrôle total du wrapping.
 */
export default function MaskText({
  lines,
  className,
  as = "span",
  stagger = 0.09,
  delay = 0.1,
  animateOnMount = false,
  play = true,
}: MaskTextProps) {
  const Tag = motion[as as "span"];

  const viewProps = animateOnMount
    ? {
        initial: "hidden" as const,
        animate: (play ? "visible" : "hidden") as "visible" | "hidden",
      }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, margin: "-10% 0px" },
      };

  return (
    <Tag
      variants={staggerContainer(stagger, delay)}
      {...viewProps}
      className={cn("block", className)}
    >
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span variants={maskUp} className="block will-change-transform">
              {line}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
