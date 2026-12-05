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

const img = (src: string, alt: string) => ({ src: `/images/${src}.jpg`, alt });

export const properties: Property[] = [
  {
    id: "sample-3bhk-apartment-sohna-road",
    name: "Contemporary 3 BHK Residence",
    location: "Sohna Road",
    category: "apartment",
    purpose: "buy",
    price: null,
    priceUnit: "total",
    areaSqft: 1850,
    bhk: 3,
    description:
      "A light-filled family apartment in a modern high-rise with balconies, open living spaces and everyday conveniences close by.",
    images: [
      img("exteriors/modern-apartment-building", "Modern white apartment building with glass balconies"),
      img("interiors/open-living-wood-wall", "Open-plan living room with wooden feature wall"),
      img("interiors/white-kitchen", "Bright modular kitchen with breakfast counter"),
    ],
    amenities: ["Covered parking", "Power backup", "Clubhouse", "24×7 security", "Lift"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
  {
    id: "sample-luxury-villa-golf-course-extension",
    name: "Modern Luxury Villa",
    location: "Golf Course Extension Road",
    category: "villa",
    purpose: "buy",
    price: null,
    priceUnit: "total",
    areaSqft: 5200,
    bhk: 5,
    description:
      "An architect-designed independent villa with a private pool, double-height living and landscaped outdoor spaces.",
    images: [
      img("exteriors/luxury-villa-pool", "Contemporary white villa with a private swimming pool"),
      img("interiors/living-room-glass-doors", "Living room opening onto a garden through glass doors"),
      img("interiors/bedroom-upholstered", "Master bedroom with upholstered bed and pendant lights"),
    ],
    amenities: ["Private pool", "Landscaped garden", "Home office", "Servant quarters", "4-car parking"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
  {
    id: "sample-2bhk-furnished-golf-course-road",
    name: "Furnished 2 BHK Apartment",
    location: "Golf Course Road",
    category: "apartment",
    purpose: "rent",
    price: null,
    priceUnit: "per-month",
    areaSqft: 1350,
    bhk: 2,
    description:
      "A move-in-ready furnished apartment with calm, neutral interiors, suited to working professionals and small families.",
    images: [
      img("interiors/living-room-grey-sofa", "Furnished living room with grey sofa and large windows"),
      img("interiors/dining-room-green-chairs", "Dining area with green upholstered chairs"),
      img("interiors/bedroom-grey", "Bedroom with grey bedding and garden view"),
    ],
    amenities: ["Fully furnished", "Air conditioning", "Gym", "Swimming pool", "Power backup"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
  {
    id: "sample-residential-plot-sector-65-71",
    name: "Residential Plot",
    location: "Sector 65–71",
    category: "plot",
    purpose: "buy",
    price: null,
    priceUnit: "total",
    areaSqft: null,
    areaLabel: "Plot size on request",
    bhk: null,
    description:
      "Land within a planned residential plotted development, ready for you to design and build the home you want.",
    images: [
      img("properties/open-land-plot", "Open land at sunrise"),
      img("exteriors/modern-house-garden", "Illustration of a modern home built on a residential plot"),
      img("exteriors/modern-house-facade", "Contemporary house facade with landscaped entrance"),
    ],
    amenities: ["Gated community", "Wide internal roads", "Parks and green areas", "Water and power supply"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
  {
    id: "sample-retail-shop-sohna-road",
    name: "High-Street Retail Shop",
    location: "Sohna Road",
    category: "shop",
    purpose: "lease",
    price: null,
    priceUnit: "per-month",
    areaSqft: 650,
    bhk: null,
    description:
      "A ground-floor retail unit with frontage and footfall, suited to fashion, lifestyle and service brands.",
    images: [
      img("commercial/retail-store-interior", "Retail store interior with clothing displays"),
      img("commercial/bright-workspace", "Bright commercial interior with large windows"),
      img("commercial/office-desk-view", "Workspace overlooking the city"),
    ],
    amenities: ["Road frontage", "Visitor parking", "Power backup", "Glass facade"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
  {
    id: "sample-office-space-golf-course-extension",
    name: "Ready Office Space",
    location: "Golf Course Extension Road",
    category: "office",
    purpose: "lease",
    price: null,
    priceUnit: "per-month",
    areaSqft: 2400,
    bhk: null,
    description:
      "A furnished, plug-and-play office floor with natural light, meeting areas and room for a growing team.",
    images: [
      img("commercial/open-plan-office", "Open-plan office with floor-to-ceiling windows"),
      img("commercial/office-corridor", "Office corridor with glass partitions"),
      img("commercial/lounge-workspace", "Lounge-style breakout area in an office"),
    ],
    amenities: ["Furnished", "Conference room", "Pantry", "Power backup", "Dedicated parking"],
    availability: "on-request",
    featured: false,
    isSample: true,
  },
  {
    id: "sample-independent-house-dlf-city",
    name: "Independent House",
    location: "DLF City",
    category: "independent-house",
    purpose: "buy",
    price: null,
    priceUnit: "total",
    areaSqft: 3600,
    bhk: 4,
    description:
      "A modern independent home with a private garden, generous living spaces and a quiet, established neighbourhood setting.",
    images: [
      img("exteriors/contemporary-house-evening", "Contemporary house with warm lights at dusk"),
      img("interiors/living-room-neutral", "Neutral living room with low wooden table"),
      img("interiors/bathroom-modern", "Modern bathroom with freestanding bathtub"),
    ],
    amenities: ["Private garden", "Terrace", "Modular kitchen", "Car parking"],
    availability: "on-request",
    featured: false,
    isSample: true,
  },
  {
    id: "sample-pg-room-sector-48",
    name: "Serviced PG Room",
    location: "Sector 48",
    category: "pg",
    purpose: "rent",
    price: null,
    priceUnit: "per-month",
    areaSqft: null,
    areaLabel: "Single & twin sharing",
    bhk: null,
    description:
      "Comfortable serviced accommodation for students and working professionals, close to offices and Sohna Road.",
    images: [
      img("interiors/serviced-bedroom", "Neat serviced bedroom with a large window"),
      img("interiors/bedroom-glass-wall", "Bedroom with a glass wall and natural light"),
      img("interiors/bedroom-classic", "Bedroom with an upholstered headboard and bedside lamps"),
    ],
    amenities: ["Meals available", "Wi-Fi", "Housekeeping", "Laundry", "Security"],
    availability: "on-request",
    featured: false,
    isSample: true,
  },
  {
    id: "sample-3bhk-rental-central-park",
    name: "Spacious 3 BHK Rental",
    location: "Central Park",
    category: "apartment",
    purpose: "rent",
    price: null,
    priceUnit: "per-month",
    areaSqft: 2100,
    bhk: 3,
    description:
      "A generous apartment in a landscaped community, with bright interiors, a modern kitchen and resort-style amenities.",
    images: [
      img("interiors/bright-living-dining", "Bright living and dining room with lounge chairs"),
      img("interiors/kitchen-island", "Kitchen with a white island and bar stools"),
      img("interiors/living-room-grey", "Living room with grey sofas and a rug"),
    ],
    amenities: ["Clubhouse", "Swimming pool", "Landscaped greens", "Gym", "24×7 security"],
    availability: "on-request",
    featured: true,
    isSample: true,
  },
];

export function propertyEnquiryMessage(p: Property) {
  return `Hello Gurgaon Realtors, I am interested in "${p.name}" (${categoryLabels[p.category]}, ${p.location}) on your website. Please share current availability and details. Ref: ${p.id}`;
}

export function getProperty(id: string) {
  return properties.find((p) => p.id === id);
}
