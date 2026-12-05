export const requirementOptions = [
  "Buy property",
  "Sell property",
  "Rent property",
  "Lease property",
  "Residential plot",
  "Commercial property",
  "PG / Hostel",
  "Documentation support",
  "Other",
] as const;

export type EnquiryInput = {
  name: string;
  phone: string;
  email?: string;
  requirement: string;
  location?: string;
  budget?: string;
  message?: string;
  propertyRef?: string;
  website?: string; // honeypot
  elapsedMs?: number;
};

/** Accepts 10-digit Indian mobiles, optionally prefixed with +91, 91 or 0. */
export function normalizeIndianPhone(raw: string) {
  const digits = raw.replace(/[\s\-().]/g, "");
  const m = digits.match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return m ? `+91${m[1]}` : null;
}

export function validateEnquiry(v: EnquiryInput) {
  const errors: Partial<Record<keyof EnquiryInput, string>> = {};
  if (!v.name || v.name.trim().length < 2) errors.name = "Please enter your full name.";
  else if (v.name.length > 80) errors.name = "Name is too long.";
  if (!v.phone?.trim()) errors.phone = "Please enter your phone number.";
  else if (!normalizeIndianPhone(v.phone)) errors.phone = "Enter a valid 10-digit Indian mobile number (e.g. 98114 11116).";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (!v.requirement) errors.requirement = "Please choose what you are looking for.";
  if (v.message && v.message.length > 1500) errors.message = "Please keep your message under 1,500 characters.";
  return errors;
}
