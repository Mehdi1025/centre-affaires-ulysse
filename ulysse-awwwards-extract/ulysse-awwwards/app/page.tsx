import Header, { HeroSubNav } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Espaces from "@/components/sections/Espaces";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Espaces />
        <Features />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <HeroSubNav />
    </>
  );
}
