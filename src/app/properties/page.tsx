import type { Metadata } from "next";
import { Suspense } from "react";
import PropertyResults from "@/components/PropertyResults";

export const metadata: Metadata = {
  title: "Properties in Gurugram — Buy, Rent, Lease & Commercial",
  description: "Search apartments, villas, independent houses, residential plots, PG accommodation and commercial shops across Gurugram with Gurgaon Realtors.",
  alternates: { canonical: "/properties" },
};

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PropertyResults />
    </Suspense>
  );
}
