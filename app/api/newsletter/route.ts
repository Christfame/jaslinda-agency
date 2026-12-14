import { NextResponse } from "next/server";
import { isEmail, newsletterConfigured, rateLimited, subscribe } from "@/lib/delivery";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`nl:${ip}`, 5)) return NextResponse.json({ error: "Too many attempts. Try again later." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  if (body.company) return NextResponse.json({ ok: true });
  if (!isEmail(body.email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (!newsletterConfigured()) return NextResponse.json({ error: "Newsletter sign-up isn't connected yet — check back soon." }, { status: 503 });
  try { await subscribe(body.email); return NextResponse.json({ ok: true }); }
  catch (e) { console.error("[newsletter]", e); return NextResponse.json({ error: "Subscription failed. Please try again." }, { status: 502 }); }
}
