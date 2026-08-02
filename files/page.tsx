import Hero from "@/components/sections/Hero";

/**
 * Page d'accueil — assemblage des sections.
 * Header / Services / Atouts (scroll horizontal) / Contact arrivent ensuite ;
 * ils sont déjà prévus dans l'arborescence (components/layout & sections).
 */
export default function HomePage() {
  return (
    <main>
      <Hero />

      {/*
        Prochaines sections (structure prête dans l'arborescence) :
        <Services />   // components/sections/Services.tsx — cartes tilt/expand
        <Atouts />     // components/sections/Atouts.tsx — scroll horizontal GSAP
        <Contact />    // components/sections/Contact.tsx — grande typo + parallaxe
      */}

      {/* Espace temporaire pour tester le smooth scroll & la parallaxe du hero. */}
      <section className="flex min-h-screen items-center justify-center bg-anthracite">
        <p className="font-display text-2xl text-offwhite/40">
          Section suivante…
        </p>
      </section>
    </main>
  );
}
