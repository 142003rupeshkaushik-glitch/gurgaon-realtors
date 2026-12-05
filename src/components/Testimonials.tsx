"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { links, reviews, site } from "@/lib/site";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={i < Math.round(n) ? "h-4 w-4 fill-orange text-orange" : "h-4 w-4 text-charcoal/25"} aria-hidden />
      ))}
    </span>
  );
}

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = reviews.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % count), 7000);
    return () => clearInterval(t);
  }, [count, paused]);

  return (
    <section id="testimonials" className="section bg-teal/25" aria-labelledby="reviews-title">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Client Experiences" title={<span id="reviews-title">Experiences That Speak for Themselves.</span>} />
            {site.verified.rating && (
              <Reveal delay={0.1} className="mt-8 flex items-center gap-4">
                <span className="font-serif text-6xl text-charcoal">{site.rating.value}</span>
                <div>
                  <Stars n={site.rating.value} />
                  <p className="mt-1 text-[13px] text-charcoal/80">Based on {site.rating.count} Google reviews</p>
                </div>
              </Reveal>
            )}
            <Reveal delay={0.15} className="mt-9">
              <a href={links.googleReviews} target="_blank" rel="noopener noreferrer" className="btn-dark">
                Read All Google Reviews <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {count > 0 ? (
              <div
                className="relative rounded-[28px] bg-ivory p-8 sm:p-12"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                aria-roledescription="carousel"
                aria-label="Google reviews"
              >
                <Quote className="h-10 w-10 text-teal" aria-hidden />
                <div className="relative mt-6 min-h-[220px]" aria-live="polite">
                  <AnimatePresence mode="wait">
                    <motion.figure key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.45 }}>
                      <blockquote className="font-serif text-[1.55rem] leading-snug text-charcoal sm:text-[1.9rem]">&ldquo;{reviews[i].text}&rdquo;</blockquote>
                      <figcaption className="mt-8 flex flex-wrap items-center gap-4">
                        <span className="font-bold text-charcoal">{reviews[i].author}</span>
                        {reviews[i].rating && <Stars n={reviews[i].rating!} />}
                        <span className="text-[13px] text-charcoal/80">via Google{reviews[i].date ? ` · ${reviews[i].date}` : ""}</span>
                      </figcaption>
                    </motion.figure>
                  </AnimatePresence>
                </div>
                {count > 1 && (
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex gap-2">
                      {reviews.map((_, k) => (
                        <button key={k} onClick={() => setI(k)} aria-label={`Show review ${k + 1}`} aria-current={k === i} className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-orange" : "w-2 bg-charcoal/25"}`} />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setI((i - 1 + count) % count)} aria-label="Previous review" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 hover:bg-charcoal hover:text-ivory"><ArrowLeft className="h-4 w-4" /></button>
                      <button onClick={() => setI((i + 1) % count)} aria-label="Next review" className="grid h-11 w-11 place-items-center rounded-full border border-charcoal/20 hover:bg-charcoal hover:text-ivory"><ArrowRight className="h-4 w-4" /></button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Reveal className="rounded-[28px] bg-ivory p-8 sm:p-12">
                <Quote className="h-10 w-10 text-teal" aria-hidden />
                <p className="mt-6 font-serif text-[1.6rem] leading-snug text-charcoal sm:text-[2rem]">
                  Hear it from our clients, in their own words.
                </p>
                <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-charcoal/80">
                  Every review of Gurgaon Realtors lives on our Google Business listing — read what buyers, sellers and tenants say about working with us, and share your own experience.
                </p>
                <a href={links.googleReviews} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-charcoal underline decoration-orange decoration-2 underline-offset-[6px] hover:text-orange">
                  View reviews on Google <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
