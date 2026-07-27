import Hero from "./sections/Hero";
import TrustedBy from "./sections/TrustedBy";
import Features from "./sections/Features";
import Showcase from "./sections/Showcase";
import Benefits from "./sections/Benefits";
import HowItWorks from "./sections/HowItWorks";
import Pricing from "./sections/Pricing";
import Testimonials from "./sections/Testimonials";
import FAQ from "./sections/FAQ";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Features />
      <Showcase />
      <Benefits />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
