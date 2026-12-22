import { Resend } from "resend";
import { site } from "@/data/site";
import type { ContactValues } from "@/lib/domain/contact";

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Branded HTML email for a new enquiry, in the Cloveode pink→orange theme. */
function buildEmailHtml(v: ContactValues, submittedAt: string) {
  const e = escapeHtml;
  const field = (label: string, value: string) =>
    value
      ? `<tr>
           <td style="padding:14px 0;border-bottom:1px solid #ededf0;color:#6e6e73;font-size:13px;font-weight:600;width:130px;vertical-align:top;">${label}</td>
           <td style="padding:14px 0;border-bottom:1px solid #ededf0;color:#1d1d1f;font-size:15px;vertical-align:top;">${value}</td>
         </tr>`
      : "";
  const messageHtml = e(v.message).replace(/\n/g, "<br>");
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f7;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(20,4,12,0.08);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <tr>
          <td style="background-color:#ff0f6a;background-image:linear-gradient(120deg,#ff0f6a 0%,#ff7a4c 100%);padding:30px 34px;">
            <div style="color:rgba(255,255,255,0.82);font-size:12px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;">Cloveode Technologies</div>
            <div style="color:#ffffff;font-size:23px;font-weight:700;margin-top:7px;letter-spacing:-0.3px;">New project enquiry</div>
          </td>
        </tr>
        <tr>
          <td style="padding:30px 34px 6px;">
            <p style="margin:0 0 22px;color:#1d1d1f;font-size:16px;line-height:1.5;">You have a new enquiry from <strong>${e(v.name)}</strong>${v.company ? ` at <strong>${e(v.company)}</strong>` : ""}.</p>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              ${field("Name", e(v.name))}
              ${field("Email", `<a href="mailto:${e(v.email)}" style="color:#ff0f6a;text-decoration:none;">${e(v.email)}</a>`)}
              ${field("Company", e(v.company))}
              ${field("Budget", e(v.budget))}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 34px 6px;">
            <div style="color:#6e6e73;font-size:13px;font-weight:600;margin-bottom:10px;">Message</div>
            <div style="background:#f5f5f7;border-radius:12px;padding:18px 20px;color:#1d1d1f;font-size:15px;line-height:1.6;">${messageHtml}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:22px 34px 6px;">
            <a href="mailto:${e(v.email)}" style="display:inline-block;background-color:#ff0f6a;background-image:linear-gradient(120deg,#ff0f6a,#ff7a4c);color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:13px 26px;border-radius:999px;">Reply to ${e(v.name)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 34px;border-top:1px solid #ededf0;margin-top:14px;">
            <div style="color:#a1a1a6;font-size:12px;">Submitted ${e(submittedAt)} &middot; <a href="https://cloveode.com" style="color:#a1a1a6;text-decoration:underline;">cloveode.com</a></div>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

/** Emails an enquiry to the studio. Throws when Resend rejects it. */
export async function sendEnquiryEmail(apiKey: string, v: ContactValues) {
  // CONTACT_TO_EMAIL may be a single address or a comma-separated list — each
  // recipient gets the enquiry. Falls back to the site email.
  const to = (process.env.CONTACT_TO_EMAIL || site.email)
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL || `Cloveode Website <onboarding@resend.dev>`;
  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: v.email,
    subject: `New enquiry from ${v.name}${v.company ? ` at ${v.company}` : ""}`,
    html: buildEmailHtml(v, submittedAt),
    // Plain-text fallback for clients that don't render HTML.
    text: [
      `New enquiry from ${v.name}`,
      "",
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      v.company && `Company: ${v.company}`,
      v.budget && `Budget: ${v.budget}`,
      "",
      v.message,
      "",
      `Submitted ${submittedAt}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });
  if (error) throw error;
}
