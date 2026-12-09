/**
 * Central business information.
 *
 * Several facts in the brief are marked "subject to verification/confirmation".
 * They live behind the flags in `verified` and stay hidden until the client
 * confirms them. Flip a flag to `true` once the fact is confirmed.
 */
/** Sub-path the site is served from ("" on its own domain; "/gurgaon-realtors" on a GitHub Pages preview). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Prefix a file in /public with the base path. */
export const asset = (path: string) => `${basePath}${path}`;
/** Preview builds are hidden from search engines. */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const site = {
  name: "Gurgaon Realtors",
  legalName: "GURGAON REALTORS",
  tagline: "We Build Your Dream.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Gurgaon Realtors is a real estate agency on Sohna Road, Gurugram, helping you buy, sell, rent and lease apartments, villas, plots and commercial property across Gurugram.",

  phoneDisplay: "+91 98114 11116",
  phoneE164: "+919811411116",
  whatsappNumber: "919811411116",

  address: {
    line1: "36, Ground Floor, JMD Galleria Mall",
    line2: "Badshahpur Sohna Road, Sector 48",
    city: "Gurugram",
    state: "Haryana",
    postalCode: "122018",
    country: "India",
  },

  // Pending client confirmation; hidden until `verified.hours` is true.
  hours: {
    summary: "10:30 AM – 6:30 PM",
    closed: "Tuesday closed",
  },
  // Pending verification; hidden until `verified.rating` is true.
  rating: { value: 4.7, count: 14 },
  foundingYear: 2017,

  verified: {
    rating: false,
    hours: false,
    foundingYear: false,
    defenceFamilies: false,
  },

  /** Add real profile URLs here; icons render only for entries with a URL. */
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
  },
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}, ${site.address.country}`;

const mapsQuery = encodeURIComponent(
  "Gurgaon Realtors, JMD Galleria Mall, Badshahpur Sohna Road, Sector 48, Gurugram, Haryana 122018",
);

export const links = {
  tel: `tel:${site.phoneE164}`,
  mapsEmbed: `https://maps.google.com/maps?q=${mapsQuery}&z=16&output=embed`,
  mapsOpen: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
  googleReviews: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
};

export const defaultWhatsAppMessage =
  "Hello Gurgaon Realtors, I visited your website and would like to know more about your property services.";

export function whatsappLink(message: string = defaultWhatsAppMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Buy", href: "/properties?purpose=buy" },
  { label: "Rent", href: "/properties?purpose=rent" },
  { label: "Sell", href: "/sell" },
  { label: "Commercial", href: "/properties?purpose=commercial" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

/**
 * Genuine Google reviews only. Copy each review verbatim from the business
 * listing, with the reviewer's consent where a name is shown. The testimonial
 * carousel appears automatically once this list has entries.
 */
export type Review = { text: string; author: string; rating?: number; date?: string };
export const reviews: Review[] = [];
