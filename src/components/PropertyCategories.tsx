import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building, Building2, House, LandPlot, Store } from "lucide-react";
import clsx from "clsx";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappLink, asset } from "@/lib/site";

export const propertyCategories = [
  { key: "independent-house", icon: House, title: "Independent Houses", text: "Private homes with room to grow.", href: "/properties?type=independent-house" },
  { key: "plot", icon: LandPlot, title: "Residential Plots", text: "Land to design and build your own home.", href: "/properties?type=plot" },
  { key: "apartment", icon: Building2, title: "Apartments", text: "Modern residences in gated communities.", href: "/properties?type=apartment" },
  { key: "builder-floor", icon: Building, title: "Builder Floors", text: "Independent floors in low-rise homes.", href: "/properties?type=builder-floor" },
  { key: "commercial", icon: Store, title: "Commercial Properties", text: "Shops, showrooms and office spaces.", href: "/properties?purpose=commercial" },
] as const;

/** Icon tiles for browsing by property type. `active` highlights the current category. */
export function CategoryTiles({ active, compact = false }: { active?: string; compact?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-6">
      {propertyCategories.map((c, i) => {
        const on = active === c.key;
        return (
          <Reveal as="li" key={c.key} delay={i * 0.06} y={24} className={clsx(i === propertyCategories.length - 1 && "col-span-2 sm:col-span-1")}>
            <Link
              href={c.href}
              aria-current={on ? "page" : undefined}
              className={clsx(
                "group flex h-full flex-col items-center rounded-[20px] text-center transition-all duration-300 hover:-translate-y-1.5 hover:bg-orange hover:shadow-[0_24px_40px_-20px_rgba(255,87,34,0.7)] focus-visible:-translate-y-1.5",
                compact ? "px-4 py-6" : "px-5 py-8 sm:py-10",
                on ? "bg-orange shadow-[0_24px_40px_-20px_rgba(255,87,34,0.7)]" : "bg-white shadow-[0_20px_45px_-30px_rgba(48,56,65,0.55)]",
              )}
            >
              <c.icon
                className={clsx("transition-colors duration-300 group-hover:text-white", compact ? "h-10 w-10" : "h-12 w-12 sm:h-14 sm:w-14", on ? "text-white" : "text-charcoal")}
                strokeWidth={1.25}
                aria-hidden
              />
              <span className={clsx("mt-5 font-sans font-semibold leading-snug transition-colors duration-300 group-hover:text-white", compact ? "text-[15px]" : "text-[15.5px] sm:text-[17px]", on ? "text-white" : "text-charcoal")}>
                {c.title}
              </span>
              {!compact && (
                <span className={clsx("mt-2 text-[13px] leading-relaxed transition-colors duration-300 group-hover:text-white/90", on ? "text-white/90" : "text-charcoal/80")}>{c.text}</span>
              )}
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

export default function PropertyCategories() {
  return (
    <section id="properties" aria-labelledby="categories-title" className="pb-20 sm:pb-24 lg:pb-32">
      <div className="relative isolate overflow-hidden bg-charcoal pb-36 pt-20 sm:pb-40 lg:pb-44 lg:pt-28">
        <Image src={asset("/images/exteriors/modern-apartment-building.webp")} alt="" aria-hidden fill sizes="100vw" className="-z-10 object-cover opacity-30" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/70 to-charcoal/90" aria-hidden />
        <div className="container-site">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="label flex items-center justify-center gap-3 text-teal"><span className="h-px w-8 bg-orange" aria-hidden />Browse by Property Type</p>
            <h2 id="categories-title" className="mt-5 text-[2.35rem] leading-[1.06] text-ivory sm:text-5xl lg:text-[3.6rem]">Explore Properties That Match Your Lifestyle</h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-relaxed text-ivory/75 sm:text-[17px]">
              From homes and plots to commercial spaces — choose what you&apos;re looking for and we&apos;ll share suitable options across Gurugram.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="container-site relative z-10 -mt-24 sm:-mt-28">
        <CategoryTiles />
        <Reveal delay={0.2} className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="text-[15.5px] text-charcoal/80">Looking for something else — a villa, PG accommodation or a property to lease?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/#contact" className="btn-dark group">Share Your Requirement <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline"><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
