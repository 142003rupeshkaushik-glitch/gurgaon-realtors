import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import PropertyCategories from "@/components/PropertyCategories";
import Services from "@/components/Services";
import About from "@/components/About";
import Areas from "@/components/Areas";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <PropertyCategories />
      <Services />
      <About />
      <Areas />
      <WhyUs />
      <Testimonials />
      <div className="py-20 sm:py-24"><CtaBand /></div>
      <ContactSection />
    </>
  );
}
