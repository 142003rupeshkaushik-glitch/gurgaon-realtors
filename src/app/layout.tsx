import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";
import { site, fullAddress, asset, isPreview } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import Providers from "@/components/Providers";

const serif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const title = "Gurgaon Realtors | Buy, Sell, Rent & Lease Property in Gurugram";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Gurgaon Realtors" },
  description: site.description,
  keywords: [
    "real estate agency Gurugram",
    "property dealer Sohna Road",
    "flats for sale Gurgaon",
    "rent apartment Gurugram",
    "residential plots Gurgaon",
    "commercial shops Gurugram",
    "Golf Course Extension Road property",
  ],
  alternates: { canonical: "/" },
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
    images: [{ url: asset("/og-image.jpg"), width: 1200, height: 630, alt: "Gurgaon Realtors — residential towers at dusk" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: [asset("/og-image.jpg")] },
  icons: {
    icon: [{ url: asset("/favicon.ico"), sizes: "any" }, { url: asset("/brand/favicon.png"), type: "image/png" }],
    apple: asset("/brand/apple-touch-icon.png"),
  },
  manifest: asset("/manifest.webmanifest"),
};

export const viewport: Viewport = { themeColor: "#303841", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: site.legalName,
  slogan: site.tagline,
  url: site.url,
  logo: `${site.url}/brand/logo-full.png`,
  image: `${site.url}/og-image.jpg`,
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  areaServed: { "@type": "City", name: "Gurugram" },
  description: site.description,
  hasMap: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(fullAddress),
  ...(site.verified.foundingYear ? { foundingDate: String(site.foundingYear) } : {}),
  ...(site.verified.rating
    ? { aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-3 focus:text-ivory">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
