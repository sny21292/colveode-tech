"use server";

import { site } from "@/data/site";
import { saveContactSubmission } from "@/lib/db";
import type { ContactState, ContactValues } from "@/lib/domain/contact";
import { sendEnquiryEmail } from "@/lib/email/enquiry";

const MAX = { name: 120, email: 200, company: 160, message: 5000 } as const;

function clean(v: FormDataEntryValue | null, max: number) {
  return String(v ?? "").trim().slice(0, max);
}

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill every field.
  if (clean(formData.get("website"), 50)) return { status: "success" };

  const name = clean(formData.get("name"), MAX.name);
  const email = clean(formData.get("email"), MAX.email);
  const company = clean(formData.get("company"), MAX.company);
  const budget = clean(formData.get("budget"), 40);
  const message = clean(formData.get("message"), MAX.message);

  const values: ContactValues = { name, email, company, budget, message };
  const errors: ContactState["errors"] = {};
  if (name.length < 2) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Add a valid email address.";
  if (message.length < 20) errors.message = "Tell us a little more, at least a sentence or two.";
  if (Object.keys(errors).length) return { status: "error", errors, values };

  // Persist to Supabase first (best-effort — never blocks the visitor).
  const saved = await saveContactSubmission(values);

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // No email configured: still a success if the enquiry landed in the database.
    if (saved) return { status: "success" };
    console.warn("[contact] RESEND_API_KEY and Supabase both missing; enquiry not captured", { name, email });
    return {
      status: "error",
      values,
      message: `Email isn’t set up on this deployment yet. Please write to ${site.email} directly.`,
    };
  }

  try {
    await sendEnquiryEmail(apiKey, values);
    return { status: "success" };
  } catch (err) {
    console.error("[contact] send failed", err);
    // The enquiry is safe in the database even though the email didn't go out.
    if (saved) return { status: "success" };
    return {
      status: "error",
      values,
      message: `Something went wrong sending your message. Please email ${site.email} instead.`,
    };
  }
}
