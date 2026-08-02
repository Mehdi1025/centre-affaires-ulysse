"use client";

import { motion } from "framer-motion";
import { staggerContainer, maskUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { Fragment } from "react";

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
};

/**
 * MaskText
 * --------------------------------------------------------------------------
 * Effet typographique "reveal" : chaque ligne est enfermée dans un conteneur
 * `overflow-hidden`, et le texte remonte depuis le bas avec un léger stagger.
 * On rend chaque ligne indépendamment pour un contrôle total du wrapping.
 */
export default function MaskText({
  lines,
  className,
  as = "span",
  stagger = 0.09,
  delay = 0.1,
  animateOnMount = false,
}: MaskTextProps) {
  const Tag = motion[as as "span"];

  const viewProps = animateOnMount
    ? { initial: "hidden" as const, animate: "visible" as const }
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
          {/* Le masque : rien ne dépasse tant que la ligne n'est pas révélée */}
          <span className="block overflow-hidden">
            <motion.span variants={maskUp} className="block will-change-transform">
              {line}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
