# Gurgaon Realtors — Website

The website for **Gurgaon Realtors** (JMD Galleria Mall, Sohna Road, Sector 48, Gurugram). Tagline: *We Build Your Dream.*

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The framework is detected automatically.
3. Add environment variables (Project → Settings → Environment Variables):
   - `FORMSPREE_FORM_ID`: the ID of a [Formspree](https://formspree.io) form. Without it the enquiry form does **not** pretend to send. It tells the visitor that online enquiries are being set up and offers WhatsApp/call with their details filled in.
   - `NEXT_PUBLIC_SITE_URL`: the public URL, e.g. `https://www.gurgaonrealtors.in`. It is used for canonical links, the sitemap and Open Graph.
4. To connect the client's domain, go to Project → Settings → Domains, add the domain, and set the DNS records Vercel shows.

## Where things live

| What | File |
|---|---|
| Business details, phone, address, nav links, Google reviews | `src/lib/site.ts` |
| Property listings (add / edit / remove) | `src/lib/properties.ts` |
| Enquiry validation (Indian phone format) | `src/lib/enquiry.ts` |
| Enquiry server endpoint (Formspree, honeypot, rate limit) | `src/app/api/enquiry/route.ts` |
| Page sections | `src/components/*` |
| Brand assets (from client Logo 11) | `public/brand/` |
| Photographs + licence manifest | `public/images/`, `IMAGE_CREDITS.md` |

### Facts awaiting client confirmation

These appear in the brief as "subject to verification". They stay **hidden** until the client confirms them. To show one, set its flag in `src/lib/site.ts → verified`:

| Flag | Shows |
|---|---|
| `rating` | "4.7 ★ Google Rating" in the hero and reviews section, plus `aggregateRating` in structured data |
| `hours` | 10:30 AM – 6:30 PM, Tuesday closed (contact + footer) |
| `foundingYear` | "Helping customers navigate Gurugram real estate since 2017." |
| `defenceFamilies` | "Trusted by Defence Families" badge |

Proprietor name is not displayed anywhere.

### Listings

`src/lib/properties.ts` currently holds **9 sample listings** (`isSample: true`). They show how listings are presented and are clearly labelled on the site: "Sample listing" badges, "Price on request", approximate areas, illustrative photos and `noindex` detail pages. Nothing is presented as real inventory, and no real projects (Godrej, M3M, DLF…) are named.

To publish real inventory, add entries with `isSample: false` and the client's own photos in `public/images/properties/`, then delete the samples. Real listings appear automatically in search, filters, the featured grid, detail pages and the sitemap.

### Testimonials

`reviews` in `src/lib/site.ts` is empty on purpose: no review text could be verified. Paste genuine Google reviews there verbatim, and the carousel replaces the "read our reviews on Google" panel.

### Social links

Add URLs to `site.social` in `src/lib/site.ts`. Only entries with a URL are rendered.
