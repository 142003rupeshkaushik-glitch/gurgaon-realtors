import Hero from "@/components/Hero";
import SearchPanel from "@/components/SearchPanel";
import PropertyCategories from "@/components/PropertyCategories";
import Services from "@/components/Services";
import About from "@/components/About";
import Areas from "@/components/Areas";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div id="search" className="container-site relative z-10 -mt-32 scroll-mt-28 sm:-mt-36">
        <Reveal y={40}>
          <SearchPanel />
        </Reveal>
      </div>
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
