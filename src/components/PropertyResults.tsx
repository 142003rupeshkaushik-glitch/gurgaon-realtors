"use client";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Info, SearchX, X } from "lucide-react";
import SearchPanel from "./SearchPanel";
import PropertyCard from "./PropertyCard";
import EnquiryForm from "./EnquiryForm";
import { budgetLabel, categoryLabels, filterProperties, properties, purposeOptions, type Category, type Filters } from "@/lib/properties";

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

  const summary = [
    chips.length ? `Search: ${chips.map((c) => c.label).join(", ")}.` : "",
  ].join(" ");

  const enquiryDefaults = {
    requirement: purposeToRequirement[filters.purpose ?? ""] ?? (filters.type === "plot" ? "Residential plot" : filters.type === "pg" ? "PG / Hostel" : ""),
    location: filters.location ?? "",
    budget: budgetLabel(filters.budget ?? ""),
    message: summary,
  };

  const title = filters.purpose === "rent" ? "Homes for Rent" : filters.purpose === "buy" ? "Properties to Buy" : filters.purpose === "commercial" ? "Commercial Property" : filters.purpose === "lease" ? "Properties for Lease" : "Explore Properties";

  return (
    <div className="pb-24 pt-32 lg:pt-40">
      <div className="container-site">
        <p className="label flex items-center gap-3 text-charcoal/80"><span className="h-px w-8 bg-orange" aria-hidden />Gurugram Properties</p>
        <h1 className="mt-5 text-[2.6rem] leading-[1.04] text-charcoal sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-charcoal/80">Refine by purpose, type, location and budget. Can&apos;t find it here? Send us your requirement and we&apos;ll share current options.</p>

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
      </div>
    </div>
  );
}
