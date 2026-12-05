"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, RotateCcw, Search } from "lucide-react";
import clsx from "clsx";
import { budgetsFor, locations, purposeOptions, typeOptions, type Filters } from "@/lib/properties";

type Props = { initial?: Filters; variant?: "hero" | "page"; onSearch?: (f: Filters) => void };

function Select({ id, label, value, onChange, children }: { id: string; label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <div className="group relative min-w-0 flex-1">
      <label htmlFor={id} className="label block text-charcoal/80">{label}</label>
      <div className="relative mt-2">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={clsx(
            "w-full cursor-pointer appearance-none truncate rounded-xl border border-charcoal/15 bg-white/80 py-3.5 pl-4 pr-10 text-[15px] font-semibold transition hover:border-charcoal/35 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40",
            value ? "text-charcoal" : "text-charcoal/80",
          )}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/80" aria-hidden />
      </div>
    </div>
  );
}

export default function SearchPanel({ initial = {}, variant = "hero", onSearch }: Props) {
  const router = useRouter();
  const [f, setF] = useState<Filters>(initial);
  useEffect(() => setF(initial), [initial.purpose, initial.type, initial.location, initial.budget]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k: keyof Filters) => (v: string) =>
    setF((prev) => {
      const next = { ...prev, [k]: v || undefined };
      // budgets differ between buying and renting; clear a budget that no longer applies
      if (k === "purpose" && prev.budget && !budgetsFor(v).some((b) => b.value === prev.budget)) next.budget = undefined;
      return next;
    });

  const dirty = Object.values(f).some(Boolean);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => v && q.set(k, v));
    if (onSearch) return onSearch(f);
    if (f.purpose === "sell") return router.push(`/sell?${q.toString()}`);
    router.push(`/properties?${q.toString()}#results`);
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Property search"
      className={clsx(
        "rounded-[28px] bg-ivory p-5 sm:p-7 lg:p-8",
        variant === "hero" && "shadow-[0_40px_80px_-40px_rgba(48,56,65,0.55)] ring-1 ring-charcoal/5",
        variant === "page" && "ring-1 ring-charcoal/10",
      )}
    >
      {variant === "hero" && (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-[1.75rem] leading-none text-charcoal sm:text-[2rem]">Find Your Perfect Property</h2>
          <p className="text-[13px] text-charcoal/80">Apartments · Villas · Plots · PG · Commercial</p>
        </div>
      )}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Select id={`${variant}-purpose`} label="Purpose" value={f.purpose ?? ""} onChange={set("purpose")}>
            <option value="">Any purpose</option>
            {purposeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
          <Select id={`${variant}-type`} label="Property Type" value={f.type ?? ""} onChange={set("type")}>
            <option value="">Any type</option>
            {typeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
          <Select id={`${variant}-location`} label="Location" value={f.location ?? ""} onChange={set("location")}>
            <option value="">All of Gurugram</option>
            {locations.map((l) => <option key={l} value={l}>{l}</option>)}
          </Select>
          <Select id={`${variant}-budget`} label="Budget" value={f.budget ?? ""} onChange={set("budget")}>
            <option value="">Any budget</option>
            {budgetsFor(f.purpose ?? "buy").map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
          </Select>
        </div>
        <div className="flex gap-2">
          {dirty && (
            <button type="button" onClick={() => (setF({}), onSearch?.({}))} aria-label="Reset search filters" className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border border-charcoal/20 text-charcoal transition hover:border-charcoal hover:bg-charcoal hover:text-ivory">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button type="submit" className="btn-primary h-[52px] flex-1 whitespace-nowrap lg:flex-none">
            <Search className="h-4 w-4" aria-hidden /> Search Properties
          </button>
        </div>
      </div>
    </form>
  );
}
