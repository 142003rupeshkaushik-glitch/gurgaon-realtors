"use client";
import { useSearchParams } from "next/navigation";
import EnquiryForm from "./EnquiryForm";
import { categoryLabels, type Category } from "@/lib/properties";

export default function SellForm() {
  const p = useSearchParams();
  const type = p.get("type") as Category | null;
  return (
    <EnquiryForm
      idPrefix="sell"
      defaults={{
        requirement: "Sell property",
        location: p.get("location") ?? "",
        message: type && categoryLabels[type] ? `I would like to sell my ${categoryLabels[type].toLowerCase()}.` : "",
      }}
    />
  );
}
