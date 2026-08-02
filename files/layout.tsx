import type { Metadata } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { CursorProvider } from "@/components/providers/CursorProvider";

/**
 * Typographie (next/font -> zéro layout shift, self-hosted automatiquement).
 *  - Display : Bricolage Grotesque -> caractère fort, idéal pour la grande typo
 *  - Body    : Inter -> lisibilité et neutralité maîtrisée
 * On expose les fonts en variables CSS consommées par Tailwind (voir config).
 */
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://centre-affaires-ulysse.fr"),
  title: {
    default: "Centre d'Affaires Ulysse — Bureaux & Coworking à Mulhouse",
    template: "%s · Centre d'Affaires Ulysse",
  },
  description:
    "Location de bureaux, coworking, salles de réunion et domiciliation au cœur de Mulhouse / Illzach. Une adresse premium pour votre entreprise.",
  openGraph: {
    title: "Centre d'Affaires Ulysse",
    description:
      "Bureaux privés, coworking, salles de réunion et domiciliation à Mulhouse.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ink font-body text-offwhite antialiased">
        {/* Smooth scroll (Lenis) enveloppe toute l'app + branche GSAP */}
        <SmoothScrollProvider>
          {/* Curseur personnalisé global + contexte de variants */}
          <CursorProvider>{children}</CursorProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
