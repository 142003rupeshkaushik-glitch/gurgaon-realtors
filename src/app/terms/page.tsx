import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" updated="December 2026">
      <p>By using this website you agree to these terms. They should be reviewed by the business owner and, where appropriate, a legal adviser before publication.</p>
      <h2>Property information</h2>
      <p>Listings, descriptions, sizes, prices and photographs on this website are for general information only and may change without notice. Listings marked &ldquo;Sample&rdquo; and photographs marked &ldquo;illustrative&rdquo; show how properties are presented and do not represent available inventory. Always verify property details, approvals and documents independently before making any decision or payment.</p>
      <h2>No offer or advice</h2>
      <p>Nothing on this website is an offer, a contract or legal, financial or tax advice. Any transaction is subject to separate written agreements between the parties involved.</p>
      <h2>Third-party links</h2>
      <p>This site links to third-party services such as Google Maps and WhatsApp. We are not responsible for their content or availability.</p>
      <h2>Intellectual property</h2>
      <p>The Gurgaon Realtors name and logo belong to {site.legalName}. Photographs are used under their respective licences.</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {fullAddress}. Phone: {site.phoneDisplay}.</p>
    </LegalPage>
  );
}
