import { NextResponse } from "next/server";
import { normalizeIndianPhone, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";

// Best-effort per-instance rate limiting (5 submissions / 10 minutes / IP).
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: EnquiryInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Spam traps: hidden honeypot field filled, or the form submitted implausibly fast.
  // Respond as if successful so bots get no signal, but deliver nothing.
  if (body.website || (typeof body.elapsedMs === "number" && body.elapsedMs < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const formId = process.env.FORMSPREE_FORM_ID;
  if (!formId) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const payload = {
    name: body.name.trim(),
    phone: normalizeIndianPhone(body.phone),
    email: body.email?.trim() || undefined,
    _replyto: body.email?.trim() || undefined,
    requirement: body.requirement,
    location: body.location || "—",
    budget: body.budget || "—",
    message: body.message?.trim() || "—",
    property_reference: body.propertyRef || "—",
    _subject: `New website enquiry: ${body.requirement} — ${body.name.trim()}`,
  };

  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
