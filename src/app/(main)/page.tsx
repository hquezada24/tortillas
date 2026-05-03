"use client";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Menu from "@/components/Menu";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import ServiceArea from "@/components/ServiceArea";
import FinalCTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Menu />
        <Gallery />
        <Testimonials />
        <ServiceArea />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
