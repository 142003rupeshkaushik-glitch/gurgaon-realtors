"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, MapPin, Star } from "lucide-react";
import { site, whatsappLink, asset } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} aria-label="Introduction" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal pb-20 pt-32 sm:pb-24 lg:min-h-[820px] lg:pb-28">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <motion.div initial={{ scale: 1.14 }} animate={{ scale: 1 }} transition={{ duration: 2.8, ease }} className="absolute inset-0">
          <Image
            src={asset("/images/hero/hero-residential-towers-dusk.webp")}
            alt="Premium residential towers with lit windows overlooking a pool at dusk"
            fill
            priority
            sizes="100vw"
            quality={80}
            className="object-cover object-[60%_center]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/55 to-charcoal/10" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-charcoal/85 to-transparent" aria-hidden />

      <motion.div style={{ opacity: fade }} className="container-site">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }} className="label flex items-center gap-3 text-teal">
          <span className="h-px w-10 bg-orange" aria-hidden /> We Build Your Dream
        </motion.p>

        <h1 className="mt-6 max-w-4xl text-[3.1rem] leading-[0.98] text-ivory sm:text-7xl lg:text-[6.4rem]">
          {["Find a Place.", "Build Your Future."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-2">
              <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.45 + i * 0.15, ease }}>
                {i === 1 ? <>Build Your <em className="not-italic text-teal">Future.</em></> : line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.9, ease }} className="mt-7 max-w-xl text-[17px] leading-relaxed text-ivory/80 sm:text-lg">
          Discover residential and commercial properties across Gurugram with a real estate partner you can trust.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.05, ease }} className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a href="#properties" className="btn-primary group">
            Explore Properties <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
          </a>
          <a href={whatsappLink("Hello Gurgaon Realtors, I would like to talk to your property experts.")} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
            Talk to Our Experts
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }} className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-ivory/75">
          {site.verified.rating ? (
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-orange text-orange" aria-hidden />
              <strong className="text-ivory">{site.rating.value}</strong> Google Rating
            </span>
          ) : null}
          <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-teal" aria-hidden /> JMD Galleria, Sohna Road, Sector 48</span>
          <span className="hidden h-3 w-px bg-ivory/30 sm:block" aria-hidden />
          <span>Gurugram Real Estate</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
