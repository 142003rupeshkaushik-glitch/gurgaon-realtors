import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import SellForm from "@/components/SellForm";
import Reveal from "@/components/Reveal";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { links, site, whatsappLink, asset } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Your Property in Gurugram",
  description: "Planning to sell an apartment, villa, plot or commercial space in Gurugram? Share your property details with Gurgaon Realtors for local guidance and assistance.",
  alternates: { canonical: "/sell" },
};

const steps = [
  { t: "Share your property", d: "Tell us the type, location and size of the property you want to sell." },
  { t: "Talk it through", d: "We discuss your expectations, timelines and local market conditions." },
  { t: "Meet buyers", d: "We help present your property and coordinate visits with interested buyers." },
  { t: "Close with clarity", d: "Guidance through paperwork and transaction formalities." },
];

export default function SellPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal pb-20 pt-36 lg:pb-28 lg:pt-48">
        <Image src={asset("/images/interiors/living-room-staircase.webp")} alt="Bright living room with a floating staircase" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/30" aria-hidden />
        <div className="container-site">
          <p className="label flex items-center gap-3 text-teal"><span className="h-px w-8 bg-orange" aria-hidden />Sell with Gurgaon Realtors</p>
          <h1 className="mt-6 max-w-3xl text-[2.8rem] leading-[1.02] text-ivory sm:text-6xl lg:text-7xl">Selling Your Property? Start Here.</h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ivory/75">Apartments, villas, independent houses, plots and commercial spaces across Gurugram — share the details and our team will guide you through the next steps.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#sell-form" className="btn-primary">List Your Property</a>
            <a href={whatsappLink("Hello Gurgaon Realtors, I would like to sell my property. Please get in touch.")} target="_blank" rel="noopener noreferrer" className="btn-outline-light"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Us</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-[2.4rem] leading-tight text-charcoal sm:text-5xl">How it works</h2>
            <ol className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.t} delay={i * 0.08} className="flex gap-5">
                  <span className="font-serif text-[2.4rem] leading-none text-teal">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-sans text-[17px] font-bold text-charcoal">{s.t}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-charcoal/80">{s.d}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <a href={links.tel} className="btn-dark mt-12"><Phone className="h-4 w-4" aria-hidden /> Call {site.phoneDisplay}</a>
          </div>
          <div id="sell-form" className="scroll-mt-28 rounded-[28px] bg-white/55 p-6 ring-1 ring-charcoal/10 sm:p-10 lg:col-span-7">
            <h2 className="text-[1.9rem] leading-tight text-charcoal">Tell us about your property</h2>
            <p className="mb-8 mt-2 text-[15px] text-charcoal/80">We&apos;ll call you back to understand your requirements.</p>
            <Suspense><SellForm /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
