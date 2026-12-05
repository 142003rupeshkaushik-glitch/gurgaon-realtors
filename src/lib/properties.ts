/**
 * Property inventory — the single source of truth for listings.
 *
 * To add a real listing, append an object to `properties` with `isSample: false`.
 * To remove the sample data, delete the entries marked `isSample: true`.
 * The shape is deliberately flat so it can later be loaded from a CMS or database
 * (replace `properties` with a fetch that returns `Property[]`).
 */

export type Purpose = "buy" | "rent" | "lease";
export type Category =
  | "apartment"
  | "villa"
  | "independent-house"
  | "builder-floor"
  | "plot"
  | "pg"
  | "shop"
  | "showroom"
  | "office";

export type Property = {
  id: string;
  name: string;
  location: string; // must match a value in `locations` for filtering
  category: Category;
  purpose: Purpose;
  /** Numeric price in rupees (total for buy, per month for rent/lease). null = on request. */
  price: number | null;
  priceUnit: "total" | "per-month";
  areaSqft: number | null;
  areaLabel?: string; // e.g. "Plot · 200 sq yd"
  bhk: number | null;
  description: string;
  images: { src: string; alt: string }[];
  amenities: string[];
  availability: "available" | "on-request" | "sold" | "rented";
  featured: boolean;
  /** Sample entries illustrate the layout only and are labelled as such on the site. */
  isSample: boolean;
};

export const categoryLabels: Record<Category, string> = {
  apartment: "Apartment",
  villa: "Villa",
  "independent-house": "Independent House",
  "builder-floor": "Builder Floor",
  plot: "Residential Plot",
  pg: "PG / Hostel",
  shop: "Commercial Shop",
  showroom: "Showroom",
  office: "Office Space",
};

export const commercialCategories: Category[] = ["shop", "showroom", "office"];

export const purposeOptions = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
  { value: "sell", label: "Sell" },
  { value: "lease", label: "Lease" },
  { value: "commercial", label: "Commercial" },
] as const;

export const typeOptions = [
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "independent-house", label: "Independent House" },
  { value: "builder-floor", label: "Builder Floor" },
  { value: "plot", label: "Residential Plot" },
  { value: "pg", label: "PG / Hostel" },
  { value: "shop", label: "Commercial Shop" },
  { value: "showroom", label: "Showroom" },
] as const;

export const locations = [
  "Sohna Road",
  "Golf Course Road",
  "Golf Course Extension Road",
  "Central Park",
  "DLF City",
  "South City",
  "Sector 48",
  "Sector 65–71",
  "Other Gurugram locations",
] as const;

export const buyBudgets = [
  { value: "0-10000000", label: "Below ₹1 Crore" },
  { value: "10000000-20000000", label: "₹1–2 Crore" },
  { value: "20000000-50000000", label: "₹2–5 Crore" },
  { value: "50000000-", label: "₹5 Crore+" },
  { value: "any", label: "Any Budget" },
] as const;

export const rentBudgets = [
  { value: "0-30000", label: "Below ₹30,000/month" },
  { value: "30000-75000", label: "₹30,000–₹75,000/month" },
  { value: "75000-150000", label: "₹75,000–₹1.5 Lakh/month" },
  { value: "150000-", label: "₹1.5 Lakh+/month" },
  { value: "any", label: "Any Budget" },
] as const;

export function budgetsFor(purpose: string) {
  return purpose === "rent" || purpose === "lease" ? rentBudgets : buyBudgets;
}

export function budgetLabel(value: string) {
  return [...buyBudgets, ...rentBudgets].find((b) => b.value === value)?.label ?? "";
}

export function formatPrice(p: Property) {
  if (p.price == null) return "Price on request";
  const v = p.price;
  const s =
    v >= 10000000
      ? `₹${(v / 10000000).toFixed(v % 10000000 === 0 ? 0 : 2)} Cr`
      : v >= 100000
        ? `₹${(v / 100000).toFixed(v % 100000 === 0 ? 0 : 1)} Lakh`
        : `₹${v.toLocaleString("en-IN")}`;
  return p.priceUnit === "per-month" ? `${s}/month` : s;
}

export type Filters = {
  purpose?: string;
  type?: string;
  location?: string;
  budget?: string;
};

/** Filters listings. Listings priced "on request" are kept when a budget is chosen. */
export function filterProperties(list: Property[], f: Filters) {
  return list.filter((p) => {
    if (f.purpose) {
      if (f.purpose === "commercial") {
        if (!commercialCategories.includes(p.category)) return false;
      } else if (f.purpose === "sell") {
        return false; // sellers get an enquiry, not listings
      } else if (p.purpose !== f.purpose) return false;
    }
    if (f.type && p.category !== f.type) return false;
    if (f.location && f.location !== "Other Gurugram locations" && p.location !== f.location) return false;
    if (f.budget && f.budget !== "any" && p.price != null) {
      const [min, max] = f.budget.split("-").map((n) => (n ? Number(n) : undefined));
      if (min != null && p.price < min) return false;
      if (max != null && p.price >= max) return false;
    }
    return true;
  });
}

/**
 * Live listings. Empty until the client supplies real, verified properties —
 * the site then shows category tiles and captures requirements as enquiries.
 *
 * Example entry:
 * {
 *   id: "3bhk-apartment-sector-48",
 *   name: "3 BHK Apartment",
 *   location: "Sector 48",
 *   category: "apartment",
 *   purpose: "buy",
 *   price: 18500000,
 *   priceUnit: "total",
 *   areaSqft: 1850,
 *   bhk: 3,
 *   description: "…",
 *   images: [{ src: "/images/properties/3bhk-sector-48-1.jpg", alt: "…" }],
 *   amenities: ["Covered parking", "Power backup"],
 *   availability: "available",
 *   featured: true,
 *   isSample: false,
 * },
 */
export const properties: Property[] = [];

export function propertyEnquiryMessage(p: Property) {
  return `Hello Gurgaon Realtors, I am interested in "${p.name}" (${categoryLabels[p.category]}, ${p.location}) on your website. Please share current availability and details. Ref: ${p.id}`;
}

export function getProperty(id: string) {
  return properties.find((p) => p.id === id);
}
