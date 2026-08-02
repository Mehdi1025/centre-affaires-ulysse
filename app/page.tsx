import Header, { HeroSubNav } from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import Interlude from "@/components/sections/Interlude";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Espaces from "@/components/sections/Espaces";
import Features from "@/components/sections/Features";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenu">
        <Hero />
        <Showcase />
        <Interlude />
        <Manifesto />
        <Services />
        <Espaces />
        <Features />
        <Testimonials />
        <Stats />
        <Contact />
      </main>
      <Footer />
      <HeroSubNav />
    </>
  );
}
