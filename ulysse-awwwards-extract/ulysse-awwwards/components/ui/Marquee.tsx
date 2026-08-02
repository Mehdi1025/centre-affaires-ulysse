"use client";

import { cn } from "@/lib/utils";

const SERVICES = [
  "Bureaux privatifs",
  "Coworking",
  "Salles de réunion",
  "Domiciliation",
  "Stockage",
  "Accès 24/7",
];

const FACTS = [
  "68110 Illzach",
  "A35 · A36 à 4 min",
  "Fibre optique",
  "Parking gratuit",
  "65 bureaux",
  "Depuis 2008",
];

function Row({
  items,
  variant,
}: {
  items: string[];
  variant: "display" | "mono";
}) {
  const block = (
    <div className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {items.map((item) => (
        <span key={item} className="flex items-center gap-10 md:gap-14">
          <span
            className={cn(
              "whitespace-nowrap uppercase",
              variant === "display"
                ? "font-display text-[13px] tracking-[0.16em] text-ink/45 md:text-base"
                : "font-mono text-[10px] tracking-[0.26em] text-ink/40 md:text-[11px]"
            )}
          >
            {item}
          </span>
          <span
            className={cn(
              "shrink-0 rounded-full bg-ink/25",
              variant === "display" ? "h-1.5 w-1.5" : "h-1 w-1"
            )}
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn(
        "animate-marquee flex w-max",
        variant === "mono" && "marquee-slow marquee-reverse"
      )}
    >
      {block}
      {block}
    </div>
  );
}

/**
 * Bandeau à deux voies qui défilent en sens inverse : les prestations en
 * display, les données du lieu en mono. Le contraste de vitesse crée une
 * profondeur sans ajouter d'ornement.
 */
export default function Marquee() {
  return (
    <div
      aria-hidden
      className="overflow-hidden border-y border-ink/10 bg-cream-light py-5 md:py-6"
    >
      <Row items={SERVICES} variant="display" />
      <div className="my-4 h-px w-full bg-ink/10 md:my-5" />
      <Row items={FACTS} variant="mono" />
    </div>
  );
}
