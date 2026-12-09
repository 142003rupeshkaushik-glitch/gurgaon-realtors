import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { fullAddress, links, navLinks, site, whatsappLink, asset } from "@/lib/site";

const services = [
  { label: "Buying", href: "/properties?purpose=buy" },
  { label: "Selling", href: "/sell" },
  { label: "Rentals", href: "/properties?purpose=rent" },
  { label: "Leasing", href: "/properties?purpose=lease" },
  { label: "Plots", href: "/properties?type=plot" },
  { label: "Commercial", href: "/properties?purpose=commercial" },
];

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer className="bg-charcoal pb-28 pt-20 text-ivory md:pb-10">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Gurgaon Realtors — home" className="relative block h-[150px] w-[215px]">
              <Image src={asset("/brand/logo-full-light.png")} alt="Gurgaon Realtors — We Build Your Dream" fill sizes="215px" className="object-contain object-left" />
            </Link>
            <p className="mt-7 max-w-xs text-[15px] leading-relaxed text-ivory/65">
              Your local real estate partner for homes, plots and commercial spaces across Gurugram.
            </p>
            {social.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {social.map(([name, url]) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="label rounded-full border border-ivory/20 px-4 py-2 text-ivory/80 hover:border-teal hover:text-teal">
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="label font-sans text-teal">Quick Links</h3>
              <ul className="mt-6 space-y-3">
                {navLinks.map((l) => (
                  <li key={l.label}><Link href={l.href} className="text-[15px] text-ivory/75 transition-colors hover:text-orange">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label font-sans text-teal">Services</h3>
              <ul className="mt-6 space-y-3">
                {services.map((l) => (
                  <li key={l.label}><Link href={l.href} className="text-[15px] text-ivory/75 transition-colors hover:text-orange">{l.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="label font-sans text-teal">Contact</h3>
              <ul className="mt-6 space-y-4 text-[15px] text-ivory/75">
                <li><a href={links.tel} className="flex gap-3 hover:text-orange"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />{site.phoneDisplay}</a></li>
                <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-orange"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal" />WhatsApp</a></li>
                <li><a href={links.mapsOpen} target="_blank" rel="noopener noreferrer" className="flex gap-3 leading-relaxed hover:text-orange"><MapPin className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden /><span>{fullAddress}</span></a></li>
                {site.verified.hours && (
                  <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden />{site.hours.summary} · {site.hours.closed}</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[13px] text-ivory/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Gurgaon Realtors. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy-policy" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
