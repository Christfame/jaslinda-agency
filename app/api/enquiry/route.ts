import { NextResponse } from "next/server";
import { deliverEnquiry, enquiryConfigured, isEmail, rateLimited, type Attachment } from "@/lib/delivery";

export const runtime = "nodejs";
const MAX_FILE = 5 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/png", "image/jpeg", "image/webp", "application/zip", "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`enq:${ip}`)) return NextResponse.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid submission." }, { status: 400 }); }

  // Honeypot: real people never fill this hidden field.
  if (String(form.get("website") ?? "").length > 0) return NextResponse.json({ ok: true });

  const str = (k: string, max = 2000) => String(form.get(k) ?? "").trim().slice(0, max);
  const fields = {
    name: str("name", 120),
    email: str("email", 254),
    company: str("company", 160),
    services: form.getAll("services").map(String).slice(0, 40),
    description: str("description", 6000),
    budget: str("budget", 60),
    timeline: str("timeline", 60),
    source: str("source", 200),
  };
  const errors: Record<string, string> = {};
  if (fields.name.length < 2) errors.name = "Please tell us your name.";
  if (!isEmail(fields.email)) errors.email = "Please enter a valid email address.";
  if (fields.services.length === 0) errors.services = "Choose at least one service.";
  if (fields.description.length < 20) errors.description = "A few more details will help us reply properly (20+ characters).";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });

  let attachment: Attachment | undefined;
  const file = form.get("file");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > MAX_FILE) return NextResponse.json({ error: "Attachments must be 5 MB or smaller.", errors: { file: "Max 5 MB." } }, { status: 422 });
    if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: "That file type isn't supported.", errors: { file: "Use PDF, image, DOC/DOCX, TXT or ZIP." } }, { status: 422 });
    attachment = { filename: file.name.replace(/[^\w.\- ]/g, "_").slice(0, 120), contentType: file.type, size: file.size, content: Buffer.from(await file.arrayBuffer()).toString("base64") };
  }

  if (!enquiryConfigured()) {
    return NextResponse.json({ error: "Online enquiries aren't connected yet. Please contact us directly while we finish setting this up.", code: "not_configured" }, { status: 503 });
  }

  try {
    await deliverEnquiry(
      { Name: fields.name, Email: fields.email, Company: fields.company, Services: fields.services, Budget: fields.budget, Timeline: fields.timeline, "Project description": fields.description, "Submitted from": fields.source },
      attachment,
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry]", err);
    return NextResponse.json({ error: "We couldn't send your enquiry just now. Please try again shortly." }, { status: 502 });
  }
}
