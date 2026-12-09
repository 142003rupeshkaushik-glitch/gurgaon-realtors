import Image from "next/image";
import { FileSignature, Headset, LayoutGrid, MapPinned, ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { site, asset } from "@/lib/site";

const reasons = [
  { icon: FileSignature, title: "Hassle-Free Formalities", text: "Guidance through property documentation and transaction formalities." },
  { icon: Headset, title: "Responsive Support", text: "Assistance throughout the property discovery process." },
  { icon: LayoutGrid, title: "Property Options", text: "Residential, rental, plotted and commercial opportunities." },
  { icon: MapPinned, title: "Local Market Knowledge", text: "Understanding of Gurugram's important property locations." },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section" aria-labelledby="why-title">
      <div className="container-site">
        <SectionHeading eyebrow="Why Choose Us" title={<span id="why-title">More Than Property. A Better Experience.</span>} />
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="relative min-h-[340px] overflow-hidden rounded-[28px] lg:col-span-5 lg:min-h-0">
            <Image src={asset("/images/exteriors/house-garden-tree.webp")} alt="Modern home surrounded by a mature garden" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            {site.verified.defenceFamilies && (
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-ivory/90 px-4 py-2 text-[13px] font-semibold text-charcoal backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-teal" aria-hidden /> Trusted by Defence Families
              </div>
            )}
          </Reveal>
          <ol className="divide-y divide-charcoal/10 border-y border-charcoal/10 lg:col-span-7">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 0.08} y={16}>
                <div className="group grid grid-cols-[auto_1fr] items-start gap-6 py-8 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:py-10">
                  <span className="font-serif text-[2.6rem] leading-none text-teal transition-colors group-hover:text-orange sm:text-[3.4rem]">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-[1.6rem] leading-tight text-charcoal sm:text-[1.9rem]">{r.title}</h3>
                    <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-charcoal/80">{r.text}</p>
                  </div>
                  <span className="hidden h-14 w-14 place-items-center rounded-full bg-charcoal text-ivory transition-colors group-hover:bg-orange sm:grid">
                    <r.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                  </span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
