"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useCursor } from "@/components/providers/CursorProvider";
import { cn } from "@/lib/utils";

const SUB_NAV = [
  { label: "Le lieu", href: "#manifeste" },
  { label: "Services", href: "#solutions" },
  { label: "Espaces", href: "#espaces" },
  { label: "Atouts", href: "#atouts" },
  { label: "Contact", href: "#contact" },
];

/**
 * Pilule de navigation flottante. La pastille active glisse d'un onglet à
 * l'autre via un layoutId — un seul objet qui se déplace, pas cinq états
 * qui clignotent.
 */
export default function SubNav({ className = "" }: { className?: string }) {
  const active = useActiveSection("#manifeste");
  const { setCursor, resetCursor } = useCursor();

  return (
    <nav
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full bg-brand p-1.5 shadow-[0_16px_50px_rgba(59,121,195,0.35)]",
        className
      )}
      aria-label="Navigation secondaire"
    >
      {SUB_NAV.map((item) => {
        const isActive = active === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={() => setCursor("hover")}
            onMouseLeave={resetCursor}
            className="relative whitespace-nowrap rounded-full px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300 lg:px-5"
          >
            {isActive && (
              <motion.span
                layoutId="subnav-pill"
                className="absolute inset-0 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 320, damping: 32 }}
              />
            )}
            <span
              className={cn(
                "relative z-[1]",
                isActive ? "text-brand" : "text-white/70 hover:text-white"
              )}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
