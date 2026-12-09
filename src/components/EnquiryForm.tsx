"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2, Phone, Send } from "lucide-react";
import clsx from "clsx";
import WhatsAppIcon from "./WhatsAppIcon";
import { normalizeIndianPhone, requirementOptions, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { buyBudgets, locations, rentBudgets } from "@/lib/properties";
import { links, site, whatsappLink } from "@/lib/site";

export type EnquiryDefaults = Partial<Pick<EnquiryInput, "requirement" | "location" | "budget" | "message" | "propertyRef">>;

type Status = "idle" | "submitting" | "success" | "not_configured" | "error";

const empty: EnquiryInput = { name: "", phone: "", email: "", requirement: "", location: "", budget: "", message: "" };

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13px] font-semibold text-charcoal">
        {label}
        {required ? <span className="ml-0.5 text-orange" aria-hidden>*</span> : <span className="ml-1.5 font-normal text-charcoal/80">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-[#B3361A]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
}

function SelectBox(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={clsx("field cursor-pointer appearance-none pr-10", !props.value && "text-charcoal/80", props.className)} />
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/80" aria-hidden />
    </div>
  );
}

export default function EnquiryForm({ defaults, idPrefix = "enq" }: { defaults?: EnquiryDefaults; idPrefix?: string }) {
  const [v, setV] = useState<EnquiryInput>({ ...empty, ...defaults });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryInput, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const started = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (defaults) setV((cur) => ({ ...cur, ...Object.fromEntries(Object.entries(defaults).filter(([, x]) => x)) }));
  }, [defaults?.requirement, defaults?.location, defaults?.budget, defaults?.message, defaults?.propertyRef]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((cur) => ({ ...cur, [k]: e.target.value }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  const id = (k: string) => `${idPrefix}-${k}`;
  const aria = (k: keyof EnquiryInput) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${id(k)}-error` : undefined });

  const waSummary = () =>
    [
      "Hello Gurgaon Realtors, I would like to enquire about a property.",
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      v.email && `Email: ${v.email}`,
      `Requirement: ${v.requirement}`,
      v.location && `Location: ${v.location}`,
      v.budget && `Budget: ${v.budget}`,
      v.propertyRef && `Property ref: ${v.propertyRef}`,
      v.message && `Message: ${v.message}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateEnquiry(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(id(first))?.focus();
      return;
    }
    // Spam traps: hidden honeypot filled in, or submitted implausibly fast.
    // Show success so bots get no signal, but send nothing.
    if (honeypot.current?.value || Date.now() - started.current < 2500) return setStatus("success");

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID;
    if (!formId) return setStatus("not_configured");

    setStatus("submitting");
    try {
      const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: v.name.trim(),
          phone: normalizeIndianPhone(v.phone),
          email: v.email?.trim() || undefined,
          _replyto: v.email?.trim() || undefined,
          requirement: v.requirement,
          location: v.location || "—",
          budget: v.budget || "—",
          message: v.message?.trim() || "—",
          property_reference: v.propertyRef || "—",
          page: window.location.href,
          _subject: `New website enquiry: ${v.requirement} — ${v.name.trim()}`,
          _gotcha: "",
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[24px] bg-white/70 p-8 text-center ring-1 ring-charcoal/10 sm:p-12" role="status">
        <CheckCircle2 className="mx-auto h-14 w-14 text-teal" aria-hidden />
        <h3 className="mt-5 text-[2rem] leading-tight text-charcoal">Thank you, {v.name.split(" ")[0]}.</h3>
        <p className="mx-auto mt-3 max-w-sm text-[15.5px] leading-relaxed text-charcoal/80">Your enquiry has been sent. Our team will get in touch with you on {v.phone} shortly.</p>
        <button type="button" onClick={() => (setV({ ...empty, ...defaults }), setStatus("idle"), (started.current = Date.now()))} className="btn-outline mt-8">Send another enquiry</button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5" aria-label="Property enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Full Name" required error={errors.name}>
          <input id={id("name")} name="name" autoComplete="name" value={v.name} onChange={set("name")} className="field" placeholder="Your name" {...aria("name")} />
        </Field>
        <Field id={id("phone")} label="Phone Number" required error={errors.phone}>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[15px] font-semibold text-charcoal/80">+91</span>
            <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={v.phone} onChange={set("phone")} className="field pl-[3.25rem]" placeholder="98114 11116" {...aria("phone")} />
          </div>
        </Field>
      </div>
      <Field id={id("email")} label="Email Address" error={errors.email}>
        <input id={id("email")} name="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} className="field" placeholder="you@example.com" {...aria("email")} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-3">
        <Field id={id("requirement")} label="Requirement" required error={errors.requirement}>
          <SelectBox id={id("requirement")} name="requirement" value={v.requirement} onChange={set("requirement")} {...aria("requirement")}>
            <option value="">Select</option>
            {requirementOptions.map((o) => <option key={o}>{o}</option>)}
          </SelectBox>
        </Field>
        <Field id={id("location")} label="Preferred Location">
          <SelectBox id={id("location")} name="location" value={v.location} onChange={set("location")}>
            <option value="">Any location</option>
            {v.location && !(locations as readonly string[]).includes(v.location) && <option>{v.location}</option>}
            {locations.map((l) => <option key={l}>{l}</option>)}
          </SelectBox>
        </Field>
        <Field id={id("budget")} label="Budget">
          <SelectBox id={id("budget")} name="budget" value={v.budget} onChange={set("budget")}>
            <option value="">Any budget</option>
            <optgroup label="Buying">{buyBudgets.filter((b) => b.value !== "any").map((b) => <option key={b.value}>{b.label}</option>)}</optgroup>
            <optgroup label="Renting">{rentBudgets.filter((b) => b.value !== "any").map((b) => <option key={b.value}>{b.label}</option>)}</optgroup>
          </SelectBox>
        </Field>
      </div>
      <Field id={id("message")} label="Message" error={errors.message}>
        <textarea id={id("message")} name="message" rows={4} value={v.message} onChange={set("message")} className="field resize-y" placeholder="Tell us about the property you're looking for…" {...aria("message")} />
      </Field>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} ref={honeypot} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {(status === "not_configured" || status === "error") && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} role="alert" className="overflow-hidden">
            <div className="rounded-2xl bg-charcoal p-5 text-[14.5px] text-ivory">
              <p className="font-semibold">
                {status === "not_configured" ? "Online enquiries are being set up — your details have not been sent yet." : "We couldn't send your enquiry just now."}
              </p>
              <p className="mt-1 text-ivory/70">Please send the same details on WhatsApp or call us directly.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={whatsappLink(waSummary())} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25D366] !py-3 text-white"><WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp</a>
                <a href={links.tel} className="btn-outline-light !py-3"><Phone className="h-4 w-4" /> {site.phoneDisplay}</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12.5px] text-charcoal/80"><span className="text-orange">*</span> Required. We use your details only to respond to this enquiry.</p>
        <button type="submit" disabled={status === "submitting"} className="btn-primary min-w-[200px]">
          {status === "submitting" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : <><Send className="h-4 w-4" aria-hidden /> Send Enquiry</>}
        </button>
      </div>
    </form>
  );
}
