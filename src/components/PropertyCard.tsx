import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, MapPin, Maximize2 } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { categoryLabels, formatPrice, propertyEnquiryMessage, type Property } from "@/lib/properties";
import { whatsappLink } from "@/lib/site";

const purposeLabel = { buy: "For Sale", rent: "For Rent", lease: "For Lease" } as const;

export default function PropertyCard({ p, priority = false }: { p: Property; priority?: boolean }) {
  const href = `/properties/${p.id}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[26px] bg-white/60 ring-1 ring-charcoal/[0.08] transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(48,56,65,0.5)]">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View details: ${p.name}`}>
        <Image
          src={p.images[0].src}
          alt={p.images[0].alt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 420px, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
          <span className="rounded-full bg-charcoal/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ivory backdrop-blur">{purposeLabel[p.purpose]}</span>
          {p.isSample && <span className="rounded-full bg-ivory/90 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-charcoal backdrop-blur">Sample listing</span>}
        </div>
        <span className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-ivory text-charcoal opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="label text-charcoal/80"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal align-middle" aria-hidden />{categoryLabels[p.category]}</p>
        <h3 className="mt-3 text-[1.6rem] leading-tight text-charcoal">
          <Link href={href} className="transition-colors hover:text-orange">{p.name}</Link>
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-[14px] text-charcoal/80"><MapPin className="h-4 w-4 text-teal" aria-hidden />{p.location}, Gurugram</p>
        <p className="mt-4 line-clamp-2 text-[14.5px] leading-relaxed text-charcoal/80">{p.description}</p>

        <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-charcoal/10 pt-5 text-[13.5px] font-semibold text-charcoal/80">
          {p.bhk != null && (
            <div className="flex items-center gap-1.5"><dt className="sr-only">Configuration</dt><BedDouble className="h-4 w-4 text-charcoal/80" aria-hidden /><dd>{p.bhk} BHK</dd></div>
          )}
          <div className="flex items-center gap-1.5">
            <dt className="sr-only">Area</dt><Maximize2 className="h-4 w-4 text-charcoal/80" aria-hidden />
            <dd>{p.areaSqft ? `${p.areaSqft.toLocaleString("en-IN")} sq ft${p.isSample ? " (approx.)" : ""}` : p.areaLabel}</dd>
          </div>
        </dl>

        <div className="mt-auto pt-6">
          <p className="font-serif text-[1.4rem] leading-none text-charcoal">{formatPrice(p)}</p>
          <div className="mt-5 flex items-center justify-between gap-3">
            <Link href={href} className="text-[12px] font-bold uppercase tracking-[0.14em] text-charcoal underline decoration-teal decoration-2 underline-offset-[6px] transition-colors hover:text-orange">
              View Details
            </Link>
            <div className="flex shrink-0 gap-2">
              <a
                href={whatsappLink(propertyEnquiryMessage(p))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${p.name} on WhatsApp`}
                className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/15 text-charcoal transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
              </a>
              <Link href={`${href}#enquire`} className="btn-primary whitespace-nowrap !px-5 !py-3 !text-[11.5px]">Enquire Now</Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
