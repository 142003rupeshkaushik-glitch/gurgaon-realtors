# Gurgaon Realtors — Website

The website for **Gurgaon Realtors** (JMD Galleria Mall, Sohna Road, Sector 48, Gurugram). Tagline: *We Build Your Dream.*

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

The site is a **fully static website**. `npm run build` produces a folder of plain HTML, CSS, JS and images that runs on any ordinary web hosting (cPanel, hPanel, Plesk, etc.). No Node.js server is needed.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build the website for upload

1. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SITE_URL`: the live address, e.g. `https://www.gurgaonrealtors.in`. The build refuses to run without it, because it's used for canonical links, the sitemap and link previews.
   - `NEXT_PUBLIC_FORMSPREE_FORM_ID`: the ID of a [Formspree](https://formspree.io) form owned by the client's email. It's safe to be public, because Formspree form IDs are meant to be used from the browser. Without it the enquiry form does **not** pretend to send. It says online enquiries are being set up and offers WhatsApp/call with the visitor's details filled in.
2. Run `npm run build`. The finished website is in the **`out/`** folder, including a hidden `.htaccess` file.

## Preview link (GitHub Pages)

`npm run build:preview` builds a copy for `https://142003rupeshkaushik-glitch.github.io/gurgaon-realtors/`, served from the `gh-pages` branch. The preview is marked `noindex`, so it won't compete with the real domain in Google.

## Upload to hosting

1. In the hosting control panel, open **File Manager → `public_html`** (the domain's web root). Delete the hosting company's default `index.html` or `default.php` if there is one.
2. Upload the **contents** of `out/`, not the folder itself. Zipping the contents, uploading the zip and using **Extract** is quickest. Make sure `.htaccess` is included, since some file managers hide dot-files.
3. Turn on the host's free **SSL certificate** for the domain.

`.htaccess` forces HTTPS, redirects the bare domain to `www.` (to prefer the bare domain instead, swap the commented rule), serves `404.html` for missing pages, and sets browser caching. Each update is just another build and upload of `out/`.

## Where things live

| What | File |
|---|---|
| Business details, phone, address, nav links, Google reviews | `src/lib/site.ts` |
| Property listings (add / edit / remove) | `src/lib/properties.ts` |
| Enquiry validation (Indian phone format) | `src/lib/enquiry.ts` |
| Enquiry form (sends to Formspree, honeypot spam trap) | `src/components/EnquiryForm.tsx` |
| Hosting rules (HTTPS, www, 404, caching) | `public/.htaccess` |
| Page sections | `src/components/*` |
| Brand assets (from client Logo 11) | `public/brand/` |
| Photographs (pre-optimised WebP) + licence manifest | `public/images/`, `IMAGE_CREDITS.md` |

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

`properties` in `src/lib/properties.ts` is **empty on purpose**. No prices, sizes or photos are shown for properties that don't exist. While it is empty:

- The home page shows **property-type tiles**: Independent Houses, Residential Plots, Apartments, Builder Floors and Commercial Properties.
- Tiles, nav links (Buy / Rent / Commercial) and location cards open `/properties`, where the visitor's choices are filled into an enquiry form, with WhatsApp and call options. There is no property search, because there is no listings database to search.

To publish real inventory, add entries to `properties` (there's a commented example in the file) with the client's own photos in `public/images/properties/`. Listing cards, detail pages and sitemap entries then switch on automatically.

### Testimonials

`reviews` in `src/lib/site.ts` is empty on purpose: no review text could be verified. Paste genuine Google reviews there verbatim, and the carousel replaces the "read our reviews on Google" panel.

### Social links

Add URLs to `site.social` in `src/lib/site.ts`. Only entries with a URL are rendered.
