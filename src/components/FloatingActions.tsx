"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageSquareText } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { links, whatsappLink } from "@/lib/site";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Gurgaon Realtors on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        className="group fixed bottom-[88px] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 md:bottom-7 md:right-7 md:h-[60px] md:w-[60px]"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20 motion-reduce:hidden" aria-hidden />
        <WhatsAppIcon className="relative h-7 w-7" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-charcoal px-4 py-2 text-[13px] font-semibold text-ivory opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
          Chat on WhatsApp
        </span>
      </motion.a>

      {/* Mobile sticky action bar */}
      <motion.div
        initial={false}
        animate={{ y: show ? 0 : 100 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-charcoal/10 bg-ivory/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
      >
        <a href={links.tel} className="btn-dark !py-3"><Phone className="h-4 w-4" /> Call Now</a>
        <Link href="/#contact" className="btn-primary !py-3"><MessageSquareText className="h-4 w-4" /> Enquire</Link>
      </motion.div>
    </>
  );
}
