"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { navLinks, site, links, whatsappLink, asset } from "@/lib/site";

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!enabled) return setActive("");
    const ids = ["about", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((cur) => (cur === e.target.id ? "" : cur));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [enabled]);
  return active;
}

function NavInner() {
  const pathname = usePathname();
  const params = useSearchParams();
  const purpose = params.get("purpose");
  const isHome = pathname === "/";
  const hasDarkHero = isHome || pathname === "/sell";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const section = useActiveSection(isHome);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, purpose]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return isHome && !section;
    if (href.startsWith("/#")) return isHome && section === href.slice(2);
    if (href.startsWith("/properties")) {
      const p = new URL(href, "http://x").searchParams.get("purpose");
      return pathname.startsWith("/properties") && purpose === p;
    }
    return pathname === href;
  };

  const solid = scrolled || !hasDarkHero || open;

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "border-b border-charcoal/10 bg-ivory/95 shadow-[0_8px_30px_-18px_rgba(48,56,65,0.35)] backdrop-blur-md" : "bg-gradient-to-b from-charcoal/55 to-transparent",
      )}
    >
      <nav aria-label="Main" className="container-site flex h-[76px] items-center justify-between gap-6 lg:h-[84px]">
        <Link href="/" aria-label="Gurgaon Realtors — home" className="relative block h-10 w-[190px] shrink-0 sm:h-11 sm:w-[210px]">
          <Image src={asset("/brand/logo-nav.png")} alt="Gurgaon Realtors" fill priority sizes="210px" className={clsx("object-contain object-left transition-opacity duration-500", solid ? "opacity-100" : "opacity-0")} />
          <Image src={asset("/brand/logo-nav-light.png")} alt="" aria-hidden fill priority sizes="210px" className={clsx("object-contain object-left transition-opacity duration-500", solid ? "opacity-0" : "opacity-100")} />
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.label}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative px-3.5 py-2 text-[13.5px] font-semibold tracking-wide transition-colors",
                    solid ? "text-charcoal/75 hover:text-charcoal" : "text-ivory/85 hover:text-white",
                    active && (solid ? "!text-charcoal" : "!text-white"),
                  )}
                >
                  {l.label}
                  {active && <motion.span layoutId="nav-underline" className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-orange" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-5 xl:flex">
          <a href={links.tel} className={clsx("flex items-center gap-2 text-[14px] font-semibold transition-colors", solid ? "text-charcoal hover:text-orange" : "text-ivory hover:text-white")}>
            <Phone className="h-4 w-4" aria-hidden /> {site.phoneDisplay}
          </a>
          <Link href="/#contact" className="btn-primary !px-5 !py-3">Enquire Now</Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <a href={links.tel} aria-label={`Call ${site.phoneDisplay}`} className={clsx("grid h-11 w-11 place-items-center rounded-full transition", solid ? "bg-charcoal text-ivory" : "bg-ivory/15 text-ivory backdrop-blur")}>
            <Phone className="h-[18px] w-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={clsx("grid h-11 w-11 place-items-center rounded-full transition", solid ? "bg-orange text-white" : "bg-ivory text-charcoal")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 76px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-ivory xl:hidden"
          >
            <div className="container-site flex min-h-full flex-col pb-10 pt-4">
              <ul className="divide-y divide-charcoal/10">
                {navLinks.map((l, i) => (
                  <motion.li key={l.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 font-serif text-[1.9rem] text-charcoal">
                      <span className={clsx(isActive(l.href) && "text-orange")}>{l.label}</span>
                      <ArrowRight className="h-5 w-5 text-charcoal/40" aria-hidden />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 pt-8">
                <a href={links.tel} className="btn-dark w-full"><Phone className="h-4 w-4" /> Call {site.phoneDisplay}</a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline w-full">WhatsApp Us</a>
                <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary w-full">Enquire Now</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-[76px]" />}>
      <NavInner />
    </Suspense>
  );
}
