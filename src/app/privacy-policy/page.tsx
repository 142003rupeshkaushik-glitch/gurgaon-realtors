import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>This policy explains how {site.legalName} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and uses personal information through this website. It should be reviewed by the business owner and, where appropriate, a legal adviser before publication.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you submit through our enquiry forms: name, phone number, email address, property requirement, preferred location, budget and message.</li>
        <li>Messages you send us on WhatsApp or by phone.</li>
        <li>Basic technical data your browser sends when you visit (such as browser type and pages viewed), used to keep the site working.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your information only to respond to your enquiry, share suitable property options and follow up on your requirement. We do not sell your personal information.</p>
      <h2>Third-party services</h2>
      <p>Enquiry forms are delivered through a form-processing service, and the site embeds Google Maps. Links to WhatsApp and Google open those services, whose own privacy policies apply.</p>
      <h2>Retention and your choices</h2>
      <p>We keep enquiry details only as long as needed to assist you. You can ask us to access, correct or delete your information at any time by calling {site.phoneDisplay} or visiting our office.</p>
      <h2>Contact</h2>
      <p>{site.legalName}, {fullAddress}. Phone: {site.phoneDisplay}.</p>
    </LegalPage>
  );
}
