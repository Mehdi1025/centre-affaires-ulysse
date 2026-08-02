import type { Metadata } from "next";
import {
  Inter,
  Archivo_Black,
  Cormorant_Garamond,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import AnchorScroll from "@/components/providers/AnchorScroll";
import { CursorProvider } from "@/components/providers/CursorProvider";
import { IntroProvider } from "@/components/providers/IntroProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/** Face utilitaire : surfaces, références de lot, coordonnées. */
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://centre-affaires-ulysse.fr"),
  title: {
    default: "Centre d'Affaires Ulysse — Bureaux & coworking à Illzach, Mulhouse",
    template: "%s · Centre d'Affaires Ulysse",
  },
  description:
    "Bureaux privatifs de 10 à 120 m², coworking, salles de réunion et domiciliation à Illzach, à 4 minutes de Mulhouse. Accès badgé 24/7, fibre optique, parking gratuit.",
  keywords: [
    "bureaux Mulhouse",
    "coworking Illzach",
    "location bureau Alsace",
    "domiciliation Mulhouse",
    "salle de réunion Illzach",
    "centre d'affaires Haut-Rhin",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://centre-affaires-ulysse.fr",
    siteName: "Centre d'Affaires Ulysse",
    title: "Centre d'Affaires Ulysse — Bureaux & coworking à Illzach",
    description:
      "Bureaux privatifs, coworking, salles de réunion et domiciliation à 4 minutes de Mulhouse.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Centre d'Affaires Ulysse",
    description:
      "Bureaux privatifs, coworking et domiciliation à Illzach, près de Mulhouse.",
  },
  robots: { index: true, follow: true },
};

/** Données structurées : le lieu est une entité locale, on le dit à Google. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Centre d'Affaires Ulysse",
  description:
    "Bureaux privatifs, coworking, salles de réunion et domiciliation à Illzach, près de Mulhouse.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9 avenue d'Italie",
    postalCode: "68110",
    addressLocality: "Illzach",
    addressRegion: "Grand Est",
    addressCountry: "FR",
  },
  telephone: "+33389525200",
  areaServed: "Mulhouse, Haut-Rhin",
  foundingDate: "2008",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "18:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${display.variable} ${serif.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="bg-cream font-body text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />

        {/* Accès clavier : première tabulation = saut au contenu */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-cream-light"
        >
          Aller au contenu
        </a>

        <SmoothScrollProvider>
          <CursorProvider>
            <IntroProvider>
              <AnchorScroll />
              <ScrollProgress />
              {children}
            </IntroProvider>
          </CursorProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
