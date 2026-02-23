import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TickerBand from "@/components/TickerBand";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import ServiceAreas from "@/components/ServiceAreas";
import Footer from "@/components/Footer";
import ScrollAnimator from "@/components/ScrollAnimator";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TickerBand />
        <About />
        <Services />
        <Process />
        <Projects />
        <Stats />
        <Testimonials />
        <CTA />
        <ServiceAreas />
      </main>
      <Footer />
      <ScrollAnimator />
    </>
  );
}