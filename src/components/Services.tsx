import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, FileCheck2, Home, KeyRound, LandPlot, BedSingle, Handshake, Store } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { asset } from "@/lib/site";

const services = [
  { icon: Home, title: "Buy Property", text: "Find suitable residential and investment properties.", href: "/properties?purpose=buy" },
  { icon: Handshake, title: "Sell Property", text: "Assistance for owners looking to sell their property.", href: "/sell" },
  { icon: KeyRound, title: "Rent Property", text: "Discover suitable rental homes.", href: "/properties?purpose=rent" },
  { icon: Building2, title: "Lease Property", text: "Residential and commercial leasing assistance.", href: "/properties?purpose=lease" },
  { icon: LandPlot, title: "Residential Plots", text: "Explore residential plotted developments.", href: "/properties?type=plot" },
  { icon: Store, title: "Commercial Property", text: "Shops, showrooms and commercial opportunities.", href: "/properties?purpose=commercial" },
  { icon: BedSingle, title: "PG & Hostels", text: "Accommodation discovery assistance.", href: "/properties?type=pg" },
  { icon: FileCheck2, title: "Documentation Support", text: "Guidance with property paperwork and formalities.", href: "/?requirement=Documentation%20support#contact" },
];

export default function Services() {
  return (
    <section id="services" className="section bg-white/40" aria-labelledby="services-title">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow="Our Services" title={<span id="services-title">Real Estate Solutions, Made Simpler.</span>} intro="One local team for buying, selling, renting and leasing — with guidance on the paperwork in between." />
            <Reveal delay={0.1} className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[16/11] lg:aspect-[4/5]">
              <Image src={asset("/images/exteriors/villa-white-pool.webp")} alt="Contemporary white villa with a swimming pool and garden" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-ivory/90 p-5 backdrop-blur">
                <p className="font-serif text-[1.35rem] leading-snug text-charcoal">Homes, plots and commercial spaces — under one roof.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[28px] bg-charcoal/10 ring-1 ring-charcoal/10 sm:grid-cols-2 lg:col-span-7">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 0.08} y={20} className="bg-ivory">
              <Link href={s.href} className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-charcoal sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal/25 text-charcoal transition-colors duration-500 group-hover:bg-teal group-hover:text-charcoal">
                    <s.icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-serif text-[1.1rem] text-charcoal/30 transition-colors group-hover:text-ivory/40">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 text-[1.55rem] leading-tight text-charcoal transition-colors duration-500 group-hover:text-ivory">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80 transition-colors duration-500 group-hover:text-ivory/70">{s.text}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-charcoal transition-colors duration-500 group-hover:text-orange">
                  Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
