import Image from "next/image";
import Link from "next/link";
import { Compass, MessagesSquare, HeartHandshake } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { site, asset } from "@/lib/site";

const points = [
  { icon: Compass, title: "Local Market Understanding", text: "Day-to-day knowledge of Gurugram's key residential and commercial corridors." },
  { icon: MessagesSquare, title: "Transparent Communication", text: "Clear answers and honest guidance at every step." },
  { icon: HeartHandshake, title: "Customer-Focused Assistance", text: "Your requirement leads the search — not the other way round." },
];

export default function About() {
  return (
    <section id="about" className="section overflow-hidden" aria-labelledby="about-title">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={asset("/images/about/living-room-warm.webp")} alt="Warm, contemporary living room with soft lighting" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 right-4 hidden w-56 rounded-[22px] bg-charcoal p-6 text-ivory shadow-2xl sm:block lg:-right-8">
            <Image src={asset("/brand/logo-symbol-light.png")} alt="" aria-hidden width={88} height={50} className="h-auto w-20" />
            <p className="mt-4 font-serif text-[1.25rem] leading-snug">Modern real estate. Timeless trust.</p>
          </div>
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeading eyebrow="About Gurgaon Realtors" title={<span id="about-title">Your Property Journey Deserves the Right Partner.</span>} />
          <Reveal delay={0.1}>
            <p className="mt-7 text-[16.5px] leading-relaxed text-charcoal/75">
              At Gurgaon Realtors, we believe finding the right property should feel straightforward and rewarding.
            </p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-charcoal/75">
              From buying your first home to exploring investment opportunities or finding the right rental space, we help you navigate Gurugram&apos;s real estate market with guidance, responsiveness and a customer-first approach.
            </p>
            {site.verified.foundingYear && (
              <p className="mt-5 font-serif text-[1.3rem] text-charcoal">Helping customers navigate Gurugram real estate since {site.foundingYear}.</p>
            )}
          </Reveal>
          <ul className="mt-10 space-y-6">
            {points.map((p, i) => (
              <Reveal as="li" key={p.title} delay={0.15 + i * 0.08} className="flex gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-charcoal/15 text-charcoal"><p.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden /></span>
                <div>
                  <h3 className="font-sans text-[16px] font-bold text-charcoal">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-charcoal/80">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.4} className="mt-10">
            <Link href="/#contact" className="btn-dark">Meet Our Team</Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
