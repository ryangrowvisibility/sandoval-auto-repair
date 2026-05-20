import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RatingBand from "@/components/RatingBand";
import StoryEditorial from "@/components/StoryEditorial";
import ServicesList from "@/components/ServicesList";
import ProcessStrip from "@/components/ProcessStrip";
import StandardsBand from "@/components/StandardsBand";
import Testimonials from "@/components/Testimonials";
import YearSpan from "@/components/YearSpan";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SchemaJsonLd from "@/components/SchemaJsonLd";

export default function Home() {
  return (
    <main className="relative isolate min-h-[100dvh] overflow-x-clip">
      <SchemaJsonLd />
      <Nav />
      <Hero />
      <RatingBand />
      <StoryEditorial />
      <ServicesList />
      <ProcessStrip />
      <StandardsBand />
      <Testimonials />
      <YearSpan />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
