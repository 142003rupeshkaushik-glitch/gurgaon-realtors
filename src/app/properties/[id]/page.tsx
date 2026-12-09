import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BedDouble, Check, Info, MapPin, Maximize2, Phone, Tag } from "lucide-react";
import Gallery from "@/components/Gallery";
import EnquiryForm from "@/components/EnquiryForm";
import PropertyCard from "@/components/PropertyCard";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { categoryLabels, formatPrice, getProperty, properties, propertyEnquiryMessage } from "@/lib/properties";
import { links, site, whatsappLink } from "@/lib/site";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  // A static export needs at least one path; with no listings yet, emit a
  // placeholder that resolves to the 404 page.
  return properties.length ? properties.map((p) => ({ id: p.id })) : [{ id: "coming-soon" }];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProperty((await params).id);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.location}, Gurugram`,
    description: p.description,
    alternates: { canonical: `/properties/${p.id}` },
    robots: p.isSample ? { index: false, follow: true } : undefined,
    openGraph: { images: [p.images[0].src] },
  };
}

const purposeLabel = { buy: "For Sale", rent: "For Rent", lease: "For Lease" } as const;
const requirementFor = { buy: "Buy property", rent: "Rent property", lease: "Lease property" } as const;

export default async function PropertyPage({ params }: Params) {
  const p = getProperty((await params).id);
  if (!p) notFound();
  const related = properties.filter((x) => x.id !== p.id && (x.category === p.category || x.purpose === p.purpose)).slice(0, 3);

  return (
    <div className="pb-24 pt-28 lg:pt-36">
      <div className="container-site">
        <Link href="/properties" className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-charcoal/80 hover:text-orange">
          <ArrowLeft className="h-4 w-4" aria-hidden /> All properties
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Gallery images={p.images} sample={p.isSample} />
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-charcoal px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ivory">{purposeLabel[p.purpose]}</span>
              <span className="rounded-full bg-teal/30 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal">{categoryLabels[p.category]}</span>
              {p.isSample && <span className="rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal ring-1 ring-charcoal/25">Sample listing</span>}
            </div>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] text-charcoal sm:text-[3.2rem]">{p.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-[16px] text-charcoal/80"><MapPin className="h-5 w-5 text-teal" aria-hidden />{p.location}, Gurugram</p>
            <p className="mt-6 font-serif text-[2rem] text-charcoal">{formatPrice(p)}</p>

            <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-charcoal/10 ring-1 ring-charcoal/10">
              {p.bhk != null && (
                <div className="bg-ivory p-4"><dt className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal/80"><BedDouble className="h-4 w-4" aria-hidden />Configuration</dt><dd className="mt-1 font-bold">{p.bhk} BHK</dd></div>
              )}
              <div className="bg-ivory p-4"><dt className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal/80"><Maximize2 className="h-4 w-4" aria-hidden />Area</dt><dd className="mt-1 font-bold">{p.areaSqft ? `${p.areaSqft.toLocaleString("en-IN")} sq ft${p.isSample ? " approx." : ""}` : p.areaLabel}</dd></div>
              <div className="bg-ivory p-4"><dt className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal/80"><Tag className="h-4 w-4" aria-hidden />Availability</dt><dd className="mt-1 font-bold capitalize">{p.availability === "on-request" ? "On request" : p.availability}</dd></div>
              <div className="bg-ivory p-4"><dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal/80">Type</dt><dd className="mt-1 font-bold">{categoryLabels[p.category]}</dd></div>
              {p.bhk == null && <div className="bg-ivory p-4"><dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal/80">Purpose</dt><dd className="mt-1 font-bold">{purposeLabel[p.purpose]}</dd></div>}
            </dl>

            <p className="mt-7 text-[16px] leading-relaxed text-charcoal/75">{p.description}</p>

            <h2 className="mt-8 font-sans text-[13px] font-bold uppercase tracking-[0.14em] text-charcoal/80">Amenities</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">
              {p.amenities.map((a) => <li key={a} className="flex items-center gap-2"><Check className="h-4 w-4 text-teal" aria-hidden />{a}</li>)}
            </ul>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a href={whatsappLink(propertyEnquiryMessage(p))} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25D366] text-white hover:!bg-charcoal"><WhatsAppIcon className="h-4 w-4" /> WhatsApp Enquiry</a>
              <a href={links.tel} className="btn-dark"><Phone className="h-4 w-4" aria-hidden /> Call {site.phoneDisplay}</a>
            </div>

            {p.isSample && (
              <p className="mt-6 flex items-start gap-2 rounded-2xl bg-teal/20 p-4 text-[13.5px] leading-relaxed text-charcoal/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                This is a sample listing that shows how properties are presented. Photographs are illustrative. Contact us for current listings matching this profile.
              </p>
            )}
          </div>
        </div>

        <section id="enquire" className="mt-20 scroll-mt-28 grid gap-10 rounded-[28px] bg-white/55 p-6 ring-1 ring-charcoal/10 sm:p-10 lg:grid-cols-5" aria-labelledby="enquire-title">
          <div className="lg:col-span-2">
            <p className="label text-charcoal/80">Enquire about this property</p>
            <h2 id="enquire-title" className="mt-4 text-[2.2rem] leading-tight text-charcoal">Interested in {p.name}?</h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-charcoal/80">Share your details and we&apos;ll get back to you with availability, pricing and a time to visit.</p>
          </div>
          <div className="lg:col-span-3">
            <EnquiryForm idPrefix="prop-enq" defaults={{ requirement: requirementFor[p.purpose], location: p.location, propertyRef: p.id, message: `I'm interested in "${p.name}" (${p.location}).` }} />
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-24" aria-labelledby="related-title">
            <h2 id="related-title" className="text-[2.2rem] text-charcoal sm:text-5xl">You may also like</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
              {related.map((r) => <li key={r.id}><PropertyCard p={r} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
