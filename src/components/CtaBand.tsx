import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappLink, asset } from "@/lib/site";

export default function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="px-3 sm:px-5">
      <div className="relative isolate mx-auto max-w-[1500px] overflow-hidden rounded-[32px] bg-charcoal">
        <Image src={asset("/images/exteriors/villa-dusk-pool.webp")} alt="" aria-hidden fill sizes="100vw" className="-z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/30" aria-hidden />
        <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border-[28px] border-teal/30" aria-hidden />
        <div className="container-site py-20 sm:py-28 lg:py-32">
          <Reveal className="max-w-2xl">
            <p className="label flex items-center gap-3 text-teal"><span className="h-px w-8 bg-orange" aria-hidden />Start the conversation</p>
            <h2 id="cta-title" className="mt-6 text-[2.5rem] leading-[1.04] text-ivory sm:text-6xl lg:text-[4.2rem]">Your Next Property Could Be One Conversation Away.</h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ivory/75">Tell us what you are looking for. Our team will help you explore suitable property opportunities in Gurugram.</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/#properties" className="btn-primary group">Find Your Property <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline-light"><WhatsAppIcon className="h-4 w-4" /> Talk to Our Team</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
