import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TrustedBy from "./sections/TrustedBy";
import About from "./sections/About";
import Services from "./sections/Services";
import Process from "./sections/Process";
import Founder from "./sections/Founder";
import Team from "./sections/Team";
import Work from "./sections/Work";
import CaseStudies from "./sections/CaseStudies";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustedBy />
      <About />
      <Work />
      <CaseStudies />
      <Services />
      <Process />
      <Founder />
      <Team />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
