"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Info } from "lucide-react";
import clsx from "clsx";
import SectionHeading from "./SectionHeading";
import PropertyCard from "./PropertyCard";
import { commercialCategories, properties, type Property } from "@/lib/properties";

const tabs: { key: string; label: string; test: (p: Property) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "buy", label: "Buy", test: (p) => p.purpose === "buy" && p.category !== "plot" },
  { key: "rent", label: "Rent", test: (p) => p.purpose === "rent" },
  { key: "plots", label: "Plots", test: (p) => p.category === "plot" },
  { key: "commercial", label: "Commercial", test: (p) => commercialCategories.includes(p.category) },
];

export default function FeaturedProperties() {
  const [tab, setTab] = useState("all");
  const list = useMemo(() => {
    const t = tabs.find((x) => x.key === tab)!;
    const pool = tab === "all" ? properties.filter((p) => p.featured) : properties;
    return pool.filter(t.test).slice(0, 6);
  }, [tab]);
  const hasSamples = properties.some((p) => p.isSample);

  return (
    <section id="properties" className="section" aria-labelledby="featured-title">
      <div className="container-site">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Properties"
            title={<span id="featured-title">Explore Properties That Match Your Lifestyle</span>}
            intro="From thoughtfully designed residences to premium investment opportunities, discover properties across Gurugram."
          />
          <div role="tablist" aria-label="Filter properties" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:shrink-0">
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={clsx(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors",
                  tab === t.key ? "text-ivory" : "text-charcoal/80 ring-1 ring-charcoal/15 hover:text-charcoal hover:ring-charcoal/40",
                )}
              >
                {tab === t.key && <motion.span layoutId="prop-tab" className="absolute inset-0 rounded-full bg-charcoal" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {hasSamples && (
          <p className="mt-8 flex items-start gap-2 text-[13px] text-charcoal/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />
            Sample listings with illustrative photographs. Prices and availability are shared on request — tell us what you need and we will send current options.
          </p>
        )}

        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <PropertyCard p={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-14 flex justify-center">
          <Link href="/properties" className="btn-dark group">
            View All Properties <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
