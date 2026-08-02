import type { Config } from "tailwindcss";

/**
 * Config Tailwind v3.
 * Les couleurs pointent vers les variables CSS définies dans globals.css
 * (:root), ce qui permet de thémer / basculer l'accent en un seul endroit.
 *
 * Portage Tailwind v4 : supprimer ce fichier et déclarer les tokens via
 * `@theme { --color-ink: ...; --font-display: ...; }` directement dans le CSS.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--color-ink)",
        anthracite: "var(--color-anthracite)",
        offwhite: "var(--color-offwhite)",
        accent: "var(--color-accent)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      transitionTimingFunction: {
        "expo-out": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
