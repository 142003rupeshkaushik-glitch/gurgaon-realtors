"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, MapPin, Navigation, Phone, ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import EnquiryForm from "./EnquiryForm";
import WhatsAppIcon from "./WhatsAppIcon";
import { fullAddress, links, site, whatsappLink } from "@/lib/site";
import { budgetLabel } from "@/lib/properties";

const purposeToRequirement: Record<string, string> = {
  buy: "Buy property",
  sell: "Sell property",
  rent: "Rent property",
  lease: "Lease property",
  commercial: "Commercial property",
};

function FormWithParams() {
  const p = useSearchParams();
  const purpose = p.get("purpose") ?? "";
  const defaults = {
    requirement: p.get("requirement") ?? purposeToRequirement[purpose] ?? "",
    location: p.get("location") ?? "",
    budget: budgetLabel(p.get("budget") ?? "") || "",
  };
  return <EnquiryForm defaults={defaults} idPrefix="contact" />;
}

export function MapBlock() {
  return (
    <div className="overflow-hidden rounded-[24px] ring-1 ring-charcoal/10">
      <iframe
        title="Map showing Gurgaon Realtors at JMD Galleria Mall, Sohna Road, Sector 48, Gurugram"
        src={links.mapsEmbed}
        className="block h-[300px] w-full border-0 grayscale-[35%] sm:h-[360px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="flex flex-col gap-2 bg-white/70 p-3 sm:flex-row">
        <a href={links.directions} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 whitespace-nowrap !py-3"><Navigation className="h-4 w-4" aria-hidden /> Get Directions</a>
        <a href={links.mapsOpen} target="_blank" rel="noopener noreferrer" className="btn-outline flex-1 !py-3"><ExternalLink className="h-4 w-4" aria-hidden /> Open in Maps</a>
      </div>
    </div>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow="Contact Us" title={<span id="contact-title">Let&apos;s Find the Right Property for You.</span>} />
          <Reveal delay={0.1} className="mt-10 space-y-6">
            <p className="font-serif text-[1.5rem] text-charcoal">{site.legalName}</p>
            <ul className="space-y-5 text-[15.5px]">
              <li>
                <a href={links.tel} className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-charcoal text-ivory transition-colors group-hover:bg-orange"><Phone className="h-5 w-5" aria-hidden /></span>
                  <span><span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/80">Call us</span><span className="font-bold text-charcoal group-hover:text-orange">{site.phoneDisplay}</span></span>
                </a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-5 w-5" /></span>
                  <span><span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/80">WhatsApp</span><span className="font-bold text-charcoal group-hover:text-orange">Chat with our team</span></span>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-teal/30 text-charcoal"><MapPin className="h-5 w-5" aria-hidden /></span>
                <address className="not-italic leading-relaxed text-charcoal/80"><span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/80">Visit our office</span>{fullAddress}</address>
              </li>
              {site.verified.hours && (
                <li className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-teal/30 text-charcoal"><Clock className="h-5 w-5" aria-hidden /></span>
                  <span className="text-charcoal/80"><span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-charcoal/80">Working hours</span>{site.hours.summary} · {site.hours.closed}</span>
                </li>
              )}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-10"><MapBlock /></Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="rounded-[28px] bg-white/55 p-6 ring-1 ring-charcoal/10 sm:p-10 lg:sticky lg:top-28">
            <h3 className="text-[1.9rem] leading-tight text-charcoal">Send us your requirement</h3>
            <p className="mb-8 mt-2 text-[15px] text-charcoal/80">Share a few details and our team will get back to you with suitable options.</p>
            <Suspense fallback={<EnquiryForm idPrefix="contact" />}>
              <FormWithParams />
            </Suspense>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
