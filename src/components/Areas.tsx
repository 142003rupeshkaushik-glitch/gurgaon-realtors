import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { locations } from "@/lib/properties";
import { asset } from "@/lib/site";

const areas = [
  { name: "Sohna Road", img: "apartment-balconies", note: "Our home base" },
  { name: "Golf Course Road", img: "twin-towers" },
  { name: "Golf Course Extension Road", img: "residential-towers" },
  { name: "DLF City Phase I", img: "villa-pool-white", filter: "DLF City" },
  { name: "South City I", img: "apartment-block-blue", filter: "South City" },
  { name: "Central Park", img: "landscaped-residential-community" },
  { name: "Sector 48", img: "apartment-modern-dark" },
  { name: "Sector 59", img: "apartment-balconies-orange" },
  { name: "Sector 62", img: "glass-towers" },
  { name: "Sectors 65–71", img: "apartment-complex", filter: "Sector 65–71" },
  { name: "Sectors 73–79", img: "apartment-brick" },
  { name: "Sectors 82–85", img: "tower-from-below" },
  { name: "Sectors 89–93", img: "modern-building-corner" },
];

function hrefFor(a: (typeof areas)[number]) {
  const key = a.filter ?? a.name;
  return (locations as readonly string[]).includes(key)
    ? `/properties?location=${encodeURIComponent(key)}#results`
    : `/?location=${encodeURIComponent(a.name)}#contact`;
}

export default function Areas() {
  return (
    <section id="areas" className="section bg-charcoal" aria-labelledby="areas-title">
      <div className="container-site">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading tone="light" eyebrow="Areas We Serve" title={<span id="areas-title">Find Your Place Across Gurugram</span>} />
          <Reveal delay={0.1}><p className="max-w-sm text-[15px] leading-relaxed text-ivory/65">From the Sohna Road corridor to Golf Course Extension Road — choose a location to explore properties or start an enquiry.</p></Reveal>
        </div>

        <ul className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:auto-rows-[240px] sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((a, i) => (
            <Reveal
              as="li"
              key={a.name}
              delay={(i % 4) * 0.06}
              y={20}
              className={clsx(i === 0 && "sm:col-span-2 sm:row-span-2")}
            >
              <Link href={hrefFor(a)} className="group relative block h-full overflow-hidden rounded-[22px]">
                <Image
                  src={asset(`/images/locations/${a.img}.webp`)}
                  alt={`Illustrative residential architecture — ${a.name}`}
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent transition-opacity group-hover:from-charcoal/95" aria-hidden />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                  <div>
                    {a.note && <p className="label mb-2 text-teal">{a.note}</p>}
                    <h3 className={clsx("leading-tight text-ivory", i === 0 ? "text-[2rem] sm:text-[2.6rem]" : "text-[1.45rem]")}>{a.name}</h3>
                    <p className="mt-1.5 text-[12px] font-bold uppercase tracking-[0.14em] text-ivory/70 transition-colors group-hover:text-orange">Explore Properties</p>
                  </div>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition-colors group-hover:bg-orange" aria-hidden>
                    <ArrowUpRight className="h-[18px] w-[18px]" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-[12px] text-ivory/75">Photographs are illustrative and do not depict the named locations.</p>
      </div>
    </section>
  );
}
