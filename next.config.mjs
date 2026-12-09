/**
 * Static export: `npm run build` writes a complete website to `out/`,
 * which can be uploaded to any ordinary web hosting (public_html).
 * Photos are pre-optimised WebP files, so Next's image server is not needed.
 *
 * @type {import('next').NextConfig}
 */
// (Preview builds on a personal Vercel account are exempt.)
if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL && !process.env.VERCEL) {
  throw new Error(
    "Set NEXT_PUBLIC_SITE_URL (e.g. https://www.yourdomain.in) in .env.local before building — " +
      "it is used for canonical links, the sitemap and link previews.",
  );
}

const nextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};
export default nextConfig;
