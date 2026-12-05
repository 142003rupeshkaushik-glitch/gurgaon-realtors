"use client";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Info, Phone, SearchX, X } from "lucide-react";
import { CategoryTiles } from "./PropertyCategories";
import WhatsAppIcon from "./WhatsAppIcon";
import { links, site, whatsappLink } from "@/lib/site";
import SearchPanel from "./SearchPanel";
import PropertyCard from "./PropertyCard";
import EnquiryForm from "./EnquiryForm";
import { budgetLabel, categoryLabels, commercialCategories, filterProperties, properties, purposeOptions, type Category, type Filters } from "@/lib/properties";

const purposeToRequirement: Record<string, string> = { buy: "Buy property", rent: "Rent property", lease: "Lease property", commercial: "Commercial property", sell: "Sell property" };

export default function PropertyResults() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters: Filters = useMemo(
    () => ({
      purpose: params.get("purpose") || undefined,
      type: params.get("type") || undefined,
      location: params.get("location") || undefined,
      budget: params.get("budget") || undefined,
    }),
    [params],
  );
  const results = useMemo(() => filterProperties(properties, filters), [filters]);

  const apply = (f: Filters) => {
    if (f.purpose === "sell") {
      const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]);
      return router.push(`/sell?${q}`);
    }
    const q = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]);
    router.replace(`${pathname}${q.toString() ? `?${q}` : ""}#results`, { scroll: false });
  };
  const remove = (k: keyof Filters) => apply({ ...filters, [k]: undefined });

  const chips = (Object.entries(filters) as [keyof Filters, string | undefined][])
    .filter(([, v]) => v)
    .map(([k, v]) => ({
      k,
      label:
        k === "purpose" ? purposeOptions.find((o) => o.value === v)?.label ?? v :
        k === "type" ? categoryLabels[v as Category] ?? v :
        k === "budget" ? budgetLabel(v!) || v : v,
    }));

  const summary = chips.length ? `I'm looking for: ${chips.map((c) => c.label).join(", ")}.` : "";
  const hasInventory = properties.length > 0;
  const activeTile = filters.purpose === "commercial" ? "commercial" : filters.type;

  const enquiryDefaults = {
    requirement:
      purposeToRequirement[filters.purpose ?? ""] ??
      (filters.type === "plot" ? "Residential plot" : filters.type === "pg" ? "PG / Hostel" : commercialCategories.includes(filters.type as Category) ? "Commercial property" : filters.type ? "Buy property" : ""),
    location: filters.location ?? "",
    budget: budgetLabel(filters.budget ?? ""),
    message: summary,
  };

  const typeTitle: Partial<Record<string, string>> = { "independent-house": "Independent Houses", plot: "Residential Plots", apartment: "Apartments", "builder-floor": "Builder Floors", villa: "Villas", pg: "PG & Hostels", shop: "Commercial Shops", showroom: "Showrooms" };
  const title = filters.type && typeTitle[filters.type] ? typeTitle[filters.type]! : filters.purpose === "rent" ? "Homes for Rent" : filters.purpose === "buy" ? "Properties to Buy" : filters.purpose === "commercial" ? "Commercial Property" : filters.purpose === "lease" ? "Properties for Lease" : "Explore Properties";

  return (
    <div className="pb-24 pt-32 lg:pt-40">
      <div className="container-site">
        <p className="label flex items-center gap-3 text-charcoal/80"><span className="h-px w-8 bg-orange" aria-hidden />Gurugram Properties</p>
        <h1 className="mt-5 text-[2.6rem] leading-[1.04] text-charcoal sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-charcoal/80">
          {hasInventory
            ? "Refine by purpose, type, location and budget. Can't find it here? Send us your requirement and we'll share current options."
            : "Our available properties change constantly and many are shared privately, so we match options to your requirement. Choose what you're looking for and send us the details."}
        </p>

        {!hasInventory && (
          <>
            <div className="mt-12"><CategoryTiles active={activeTile} compact /></div>
            <div className="mt-6"><SearchPanel variant="page" initial={filters} onSearch={apply} /></div>
            <div id="results" className="mt-12 grid scroll-mt-28 gap-10 rounded-[28px] bg-white/55 p-6 ring-1 ring-charcoal/10 sm:p-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <p className="label text-charcoal/80">Your requirement</p>
                <h2 className="mt-4 text-[2.1rem] leading-tight text-charcoal">Tell us what you need. We&apos;ll find the options.</h2>
                {chips.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {chips.map((c) => (
                      <button key={c.k} onClick={() => remove(c.k)} className="flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-1.5 text-[13px] font-semibold text-ivory hover:bg-orange" aria-label={`Remove ${c.label}`}>
                        {c.label} <X className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    ))}
                  </div>
                )}
                <p className="mt-6 text-[15.5px] leading-relaxed text-charcoal/80">Your choices are filled in on the form. Our team will get back to you with suitable properties across Gurugram.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <a href={whatsappLink(`Hello Gurgaon Realtors, ${summary || "I'm looking for a property in Gurugram."} Please share suitable options.`)} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25D366] text-white hover:!bg-charcoal"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
                  <a href={links.tel} className="btn-outline"><Phone className="h-4 w-4" aria-hidden /> {site.phoneDisplay}</a>
                </div>
              </div>
              <div className="lg:col-span-3"><EnquiryForm defaults={enquiryDefaults} idPrefix="search-enq" /></div>
            </div>
          </>
        )}

        {hasInventory && (<>
        <div className="mt-10"><SearchPanel variant="page" initial={filters} onSearch={apply} /></div>

        <div id="results" className="scroll-mt-28 pt-12">
          <div className="flex flex-wrap items-center gap-3">
            <p className="mr-2 text-[15px] font-semibold text-charcoal" aria-live="polite">
              {results.length} {results.length === 1 ? "property" : "properties"} found
            </p>
            {chips.map((c) => (
              <button key={c.k} onClick={() => remove(c.k)} className="group flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-1.5 text-[13px] font-semibold text-ivory hover:bg-orange" aria-label={`Remove filter ${c.label}`}>
                {c.label} <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            ))}
            {chips.length > 0 && <button onClick={() => apply({})} className="text-[13px] font-semibold text-charcoal/80 underline underline-offset-4 hover:text-orange">Clear all</button>}
          </div>

          {results.some((p) => p.isSample) && (
            <p className="mt-5 flex items-start gap-2 text-[13px] text-charcoal/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
              These are sample listings with illustrative photographs, not live inventory. Send us your requirement to receive current, available options.
            </p>
          )}

          {results.length > 0 ? (
            <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((p, i) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45, delay: i * 0.04 }}>
                    <PropertyCard p={p} priority={i < 3} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <div className="mt-10 grid gap-10 rounded-[28px] bg-white/55 p-6 ring-1 ring-charcoal/10 sm:p-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <SearchX className="h-12 w-12 text-teal" aria-hidden />
                <h2 className="mt-5 text-[2rem] leading-tight text-charcoal">No listings match this search yet.</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-charcoal/80">Many properties are shared privately and never listed online. Send us this requirement — your search has been filled in — and our team will come back with suitable options.</p>
                <button onClick={() => apply({})} className="btn-outline mt-7">Reset search</button>
              </div>
              <div className="lg:col-span-3"><EnquiryForm defaults={enquiryDefaults} idPrefix="search-enq" /></div>
            </div>
          )}

          {results.length > 0 && (
            <div className="mt-16 grid gap-10 rounded-[28px] bg-charcoal p-6 text-ivory sm:p-10 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <h2 className="text-[2rem] leading-tight">Looking for something specific?</h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-ivory/70">Send your requirement with these search details and we&apos;ll share matching properties that may not be listed online.</p>
              </div>
              <div className="rounded-[22px] bg-ivory p-6 sm:p-8 lg:col-span-3"><EnquiryForm defaults={enquiryDefaults} idPrefix="results-enq" /></div>
            </div>
          )}
        </div>
        </>)}
      </div>
    </div>
  );
}
