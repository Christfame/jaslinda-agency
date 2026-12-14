import "server-only";

/**
 * Enquiry & newsletter delivery. Nothing here pretends to succeed:
 * if no destination is configured the API returns 503 and the UI says so.
 *
 * Enquiries  → Resend (RESEND_API_KEY + ENQUIRY_TO_EMAIL [+ ENQUIRY_FROM_EMAIL])
 *              and/or a webhook (ENQUIRY_WEBHOOK_URL — e.g. Make.com, Zapier, n8n, Formspree)
 * Newsletter → Mailchimp (MAILCHIMP_API_KEY + MAILCHIMP_AUDIENCE_ID) or NEWSLETTER_WEBHOOK_URL
 */

export type Attachment = { filename: string; content: string; contentType: string; size: number };

export function enquiryConfigured() {
  return Boolean((process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) || process.env.ENQUIRY_WEBHOOK_URL);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function deliverEnquiry(fields: Record<string, string | string[]>, attachment?: Attachment) {
  const results: string[] = [];
  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:6px 12px">${esc(Array.isArray(v) ? v.join(", ") : v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_TO_EMAIL) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "Jaslinda Website <onboarding@resend.dev>",
        to: process.env.ENQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: typeof fields.email === "string" ? fields.email : undefined,
        subject: `New project enquiry — ${fields.name}${fields.company ? ` (${fields.company})` : ""}`,
        html: `<h2 style="font-family:sans-serif">New project enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
        attachments: attachment ? [{ filename: attachment.filename, content: attachment.content }] : undefined,
      }),
    });
    if (!res.ok) throw new Error(`Email delivery failed (${res.status})`);
    results.push("email");
  }

  if (process.env.ENQUIRY_WEBHOOK_URL) {
    const res = await fetch(process.env.ENQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "project_enquiry", receivedAt: new Date().toISOString(), ...fields, attachment: attachment ?? null }),
    });
    if (!res.ok) throw new Error(`Webhook delivery failed (${res.status})`);
    results.push("webhook");
  }
  return results;
}

export function newsletterConfigured() {
  return Boolean((process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_AUDIENCE_ID) || process.env.NEWSLETTER_WEBHOOK_URL);
}

export async function subscribe(email: string) {
  if (process.env.MAILCHIMP_API_KEY && process.env.MAILCHIMP_AUDIENCE_ID) {
    const dc = process.env.MAILCHIMP_API_KEY.split("-").pop();
    const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_AUDIENCE_ID}/members`, {
      method: "POST",
      headers: { Authorization: `Basic ${Buffer.from(`any:${process.env.MAILCHIMP_API_KEY}`).toString("base64")}`, "Content-Type": "application/json" },
      body: JSON.stringify({ email_address: email, status: "pending" }),
    });
    if (!res.ok && res.status !== 400) throw new Error(`Subscription failed (${res.status})`);
    return;
  }
  if (process.env.NEWSLETTER_WEBHOOK_URL) {
    const res = await fetch(process.env.NEWSLETTER_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "newsletter", email }) });
    if (!res.ok) throw new Error(`Subscription failed (${res.status})`);
  }
}

/* Simple in-memory rate limiter. On serverless hosts each instance has its own
   memory, so treat this as a speed bump — add Upstash/Redis for strict limits. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(key, list);
  return list.length > max;
}

export const isEmail = (s: unknown): s is string => typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length < 255;
