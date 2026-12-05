"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

export default function Gallery({ images, sample }: { images: { src: string; alt: string }[]; sample?: boolean }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-charcoal/10">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
            <Image src={images[i].src} alt={images[i].alt} fill priority={i === 0} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        {sample && <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-charcoal">Illustrative photographs</span>}
        <span className="absolute bottom-4 right-4 rounded-full bg-charcoal/80 px-3 py-1 text-[12px] font-semibold text-ivory">{i + 1} / {images.length}</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
        {images.map((img, k) => (
          <button
            key={img.src}
            onClick={() => setI(k)}
            aria-label={`Show photo ${k + 1}: ${img.alt}`}
            aria-pressed={k === i}
            className={clsx("relative aspect-[4/3] overflow-hidden rounded-2xl transition", k === i ? "ring-2 ring-orange ring-offset-2 ring-offset-ivory" : "opacity-70 hover:opacity-100")}
          >
            <Image src={img.src} alt="" fill sizes="20vw" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
