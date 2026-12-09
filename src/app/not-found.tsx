import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <div className="container-site flex min-h-[80vh] flex-col items-start justify-center pt-24">
      <p className="label text-charcoal/80">404</p>
      <h1 className="mt-4 text-5xl text-charcoal sm:text-7xl">This page has moved out.</h1>
      <p className="mt-5 max-w-md text-[16px] text-charcoal/80">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to finding the right property.</p>
      <div className="mt-9 flex gap-3">
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href="/properties" className="btn-outline">Browse Properties</Link>
      </div>
    </div>
  );
}
