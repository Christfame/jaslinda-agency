/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Sample deliverables: HTML/SVG mock-ups drawn at a 1000px design width
 * (scaled to fit by <Scaler>). Every brand in them is fictional and every number
 * is sample data; the page labels them as such.
 */
import type { CSSProperties, ReactNode } from "react";

export type P = { bg: string; fg: string; ac: string; mu: string };
type S = Record<string, any> & { p: P; brand: string };

const mono: CSSProperties = { fontFamily: "var(--font-jetbrains), ui-monospace, monospace" };
const serif: CSSProperties = { fontFamily: "var(--font-instrument), Georgia, serif" };
const wide: CSSProperties = { fontFamily: "var(--font-archivo), system-ui, sans-serif", fontStretch: "112%" };

/* ── small building blocks ─────────────────────────────────── */
const Lines = ({ n = 3, w = [100, 92, 64], c = "currentColor", o = 0.18, h = 8, gap = 8 }: { n?: number; w?: number[]; c?: string; o?: number; h?: number; gap?: number }) => (
  <div style={{ display: "grid", gap }}>{Array.from({ length: n }).map((_, i) => <div key={i} style={{ height: h, width: `${w[i % w.length]}%`, background: c, opacity: o, borderRadius: 99 }} />)}</div>
);
/** Abstract "photo": layered gradient shapes, tinted by palette. */
export const Pic = ({ p, seed = 0, r = 12, style, children, label }: { p: P; seed?: number; r?: number; style?: CSSProperties; children?: ReactNode; label?: string }) => {
  const a = [p.ac, p.mu, p.fg][seed % 3], b = [p.mu, p.ac, p.ac][seed % 3];
  const shapes = [
    <circle key="c" cx={60 + (seed * 37) % 30} cy={42} r={26} fill={b} opacity={0.9} />,
    <rect key="r" x={10 + (seed * 13) % 40} y={52} width={70} height={60} rx={4} fill={a} opacity={0.55} />,
    <path key="p" d={`M0 ${80 - (seed % 4) * 6} Q 50 ${50 + (seed % 5) * 8} 100 ${70} V100 H0Z`} fill={p.fg} opacity={0.22} />,
  ];
  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: r, background: `linear-gradient(${120 + seed * 40}deg, ${p.mu}, ${p.bg})`, ...style }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>{shapes}</svg>
      {label && <span style={{ ...mono, position: "absolute", left: 10, bottom: 8, fontSize: 10, letterSpacing: 1, color: p.bg, background: p.fg, padding: "2px 6px", borderRadius: 4, opacity: 0.85 }}>{label}</span>}
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
};
const Btn = ({ p, children, ghost, sm }: { p: P; children: ReactNode; ghost?: boolean; sm?: boolean }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: sm ? "7px 14px" : "11px 20px", borderRadius: 99, fontSize: sm ? 12 : 14, fontWeight: 600, background: ghost ? "transparent" : p.ac, color: ghost ? p.fg : p.bg, border: `1.5px solid ${ghost ? p.fg + "55" : p.ac}`, whiteSpace: "nowrap" }}>{children}</span>
);
const Chip = ({ children, bg, fg }: { children: ReactNode; bg: string; fg: string }) => (
  <span style={{ ...mono, fontSize: 10.5, letterSpacing: 0.5, padding: "3px 8px", borderRadius: 99, background: bg, color: fg, whiteSpace: "nowrap" }}>{children}</span>
);
const Logo = ({ brand, c, size = 18 }: { brand: string; c: string; size?: number }) => (
  <span style={{ ...wide, fontWeight: 800, fontSize: size, letterSpacing: -0.5, color: c }}>{brand}<span style={{ opacity: 0.5 }}>.</span></span>
);

/* ── device frames ─────────────────────────────────────────── */
export const Browser = ({ url, badge, children, dark }: { url: string; badge?: string; children: ReactNode; dark?: boolean }) => (
  <div style={{ borderRadius: 14, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(0,0,0,.35), 0 0 0 1px rgba(0,0,0,.12)", background: "#fff" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 14px", background: dark ? "#1b1b1e" : "#ECEAE6" }}>
      <div style={{ display: "flex", gap: 6 }}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <i key={c} style={{ width: 11, height: 11, borderRadius: 99, background: c }} />)}</div>
      <div style={{ ...mono, flex: 1, fontSize: 11.5, padding: "5px 12px", borderRadius: 7, background: dark ? "#2a2a2e" : "#fff", color: dark ? "#bbb" : "#555" }}>🔒 {url}</div>
      {badge && <Chip bg={dark ? "#333" : "#fff"} fg={dark ? "#ddd" : "#333"}>{badge}</Chip>}
    </div>
    {children}
  </div>
);
export const Phone = ({ children, w = 250, bg = "#fff" }: { children: ReactNode; w?: number; bg?: string }) => (
  <div style={{ width: w, borderRadius: 34, padding: 9, background: "#111", boxShadow: "0 30px 60px -20px rgba(0,0,0,.45)" }}>
    <div style={{ position: "relative", borderRadius: 26, overflow: "hidden", background: bg, aspectRatio: "9/19.2" }}>
      <i style={{ position: "absolute", top: 7, left: "50%", transform: "translateX(-50%)", width: 70, height: 18, borderRadius: 99, background: "#111", zIndex: 5 }} />
      {children}
    </div>
  </div>
);
const Paper = ({ children, w = 520, pad = 44, style }: { children: ReactNode; w?: number | string; pad?: number; style?: CSSProperties }) => (
  <div style={{ width: w, background: "#FFFDF8", color: "#1d1b17", padding: pad, borderRadius: 4, boxShadow: "0 24px 50px -18px rgba(0,0,0,.35), 0 0 0 1px rgba(0,0,0,.06)", ...style }}>{children}</div>
);
const Stage = ({ children, bg, pad = 40, style }: { children: ReactNode; bg: string; pad?: number; style?: CSSProperties }) => (
  <div style={{ background: bg, padding: pad, borderRadius: 18, ...style }}>{children}</div>
);

/* ── 1. Website ────────────────────────────────────────────── */
function Widget({ s }: { s: S }) {
  const { p } = s;
  const card: CSSProperties = { background: p.bg, color: p.fg, borderRadius: 14, padding: 18, boxShadow: "0 18px 40px -16px rgba(0,0,0,.35)", fontSize: 13 };
  const row = (a: ReactNode, b: ReactNode, k?: string) => <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderTop: `1px solid ${p.fg}18` }}><span>{a}</span><span style={{ opacity: 0.7 }}>{b}</span></div>;
  switch (s.widget) {
    case "booking": return (
      <div style={card}><b style={{ fontSize: 15 }}>{s.widgetTitle ?? "Check availability"}</b>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, margin: "12px 0" }}>{(s.fields ?? ["Check-in · Fri 14", "Check-out · Sun 16", "Guests · 2 adults", "Room · Any"]).map((f: string) => <div key={f} style={{ border: `1px solid ${p.fg}25`, borderRadius: 8, padding: "8px 10px", fontSize: 12 }}>{f}</div>)}</div>
        <div style={{ textAlign: "center" }}><Btn p={p}>{s.widgetCta ?? "See dates & prices"}</Btn></div></div>);
    case "search": return (
      <div style={card}><div style={{ border: `1px solid ${p.fg}30`, borderRadius: 99, padding: "9px 14px", fontSize: 12.5 }}>🔍 {s.searchText ?? "Search"}</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "10px 0" }}>{(s.filters ?? ["Open now", "Nearby", "Top rated"]).map((f: string, i: number) => <Chip key={f} bg={i === 0 ? p.ac : p.fg + "12"} fg={i === 0 ? p.bg : p.fg}>{f}</Chip>)}</div>
        {(s.results ?? ["Result one", "Result two", "Result three"]).map((r: string, i: number) => <div key={r} style={{ display: "flex", gap: 10, alignItems: "center", padding: "7px 0", borderTop: `1px solid ${p.fg}15` }}><Pic p={p} seed={i} r={6} style={{ width: 38, height: 38, flex: "none" }} /><div style={{ flex: 1 }}><b style={{ fontSize: 12.5 }}>{r}</b><Lines n={1} w={[70]} h={5} /></div></div>)}</div>);
    case "menu": return (
      <div style={card}><b style={{ ...serif, fontSize: 22 }}>{s.widgetTitle ?? "Tonight's menu"}</b>
        {(s.items ?? [["Charred leeks, hazelnut", "14"], ["Market fish, brown butter", "29"], ["Slow lamb shoulder", "32"], ["Burnt honey tart", "11"]]).map(([a, b]: string[]) => row(a, b, a))}
        <div style={{ marginTop: 10 }}><Btn p={p} sm>Reserve a table</Btn></div></div>);
    case "donate": return (
      <div style={card}><b style={{ fontSize: 15 }}>{s.widgetTitle ?? "Fund a month of meals"}</b>
        <div style={{ display: "flex", gap: 6, margin: "12px 0" }}>{["$25", "$50", "$100", "Other"].map((a, i) => <span key={a} style={{ flex: 1, textAlign: "center", padding: "9px 0", borderRadius: 8, border: `1.5px solid ${i === 1 ? p.ac : p.fg + "25"}`, fontWeight: 600 }}>{a}</span>)}</div>
        <div style={{ height: 8, background: p.fg + "15", borderRadius: 99 }}><div style={{ width: "64%", height: 8, background: p.ac, borderRadius: 99 }} /></div>
        <p style={{ ...mono, fontSize: 10.5, opacity: 0.6, margin: "6px 0 12px" }}>Campaign progress · sample</p><Btn p={p}>Donate monthly</Btn></div>);
    case "course": return (
      <div style={card}><b style={{ fontSize: 15 }}>{s.widgetTitle ?? "Module 2 · Foundations"}</b>
        {(s.items ?? ["Welcome & how this works", "Lesson 1 · Core ideas", "Lesson 2 · Practice set", "Quiz · Check your understanding"]).map((l: string, i: number) => row(<><span style={{ color: i < 2 ? p.ac : undefined }}>{i < 2 ? "✓" : "○"}</span> {l}</>, i < 2 ? "Done" : `${6 + i * 3} min`, l))}
        <div style={{ height: 6, background: p.fg + "15", borderRadius: 99, marginTop: 8 }}><div style={{ width: "45%", height: 6, background: p.ac, borderRadius: 99 }} /></div></div>);
    case "login": return (
      <div style={card}><b style={{ fontSize: 15 }}>{s.widgetTitle ?? "Members sign in"}</b>
        {["Email address", "Password"].map((f) => <div key={f} style={{ border: `1px solid ${p.fg}25`, borderRadius: 8, padding: "9px 10px", margin: "10px 0 0", fontSize: 12, opacity: 0.7 }}>{f}</div>)}
        <div style={{ margin: "12px 0" }}><Btn p={p}>Sign in</Btn></div>
        <p style={{ fontSize: 12, opacity: 0.7 }}>{s.widgetNote ?? "New here? Plans from $12/month"}</p></div>);
    case "checkout": return (
      <div style={card}><b style={{ fontSize: 15 }}>Your order</b>
        {(s.items ?? [["Product name · M", "$48.00"], ["Second item", "$22.00"], ["Shipping", "Free"]]).map(([a, b]: string[]) => row(a, b, a))}
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, padding: "10px 0" }}><span>Total</span><span>{s.total ?? "$70.00"}</span></div>
        <div style={{ display: "grid", gap: 6 }}>{(s.pay ?? ["Pay with card", "Express checkout"]).map((x: string, i: number) => <span key={x} style={{ textAlign: "center", padding: "9px 0", borderRadius: 8, fontWeight: 600, background: i === 0 ? p.ac : p.fg, color: p.bg }}>{x}</span>)}</div></div>);
    case "api": return (
      <div style={{ ...card, background: "#111318", color: "#d6e2ff", ...mono, fontSize: 11.5, lineHeight: 1.6 }}>
        {(s.code ?? ["POST /webhooks/orders  200 OK", "→ CRM: contact upserted", "→ Inventory: stock −1", "→ Slack: #orders notified"]).map((l: string, i: number) => <div key={l} style={{ color: i === 0 ? "#7CF2C4" : undefined }}>{l}</div>)}</div>);
    case "speed": return (
      <div style={card}><b style={{ fontSize: 14 }}>Performance (sample audit)</b>
        <div style={{ display: "flex", gap: 14, marginTop: 12 }}>{[["Before", 41, "#E5484D"], ["After", 96, "#30A46C"]].map(([l, v, c]) => (
          <div key={l as string} style={{ textAlign: "center", flex: 1 }}><svg viewBox="0 0 36 36" style={{ width: 70 }}><circle cx="18" cy="18" r="15.9" fill="none" stroke={p.fg + "18"} strokeWidth="3" /><circle cx="18" cy="18" r="15.9" fill="none" stroke={c as string} strokeWidth="3" strokeDasharray={`${v} 100`} transform="rotate(-90 18 18)" /><text x="18" y="21.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={c as string}>{v}</text></svg><div style={{ ...mono, fontSize: 10.5 }}>{l}</div></div>))}</div>
        {[["Largest paint", "4.8s → 1.3s"], ["Page weight", "6.1MB → 0.9MB"]].map(([a, b]) => row(a, b, a))}</div>);
    case "status": return (
      <div style={card}><b style={{ fontSize: 14 }}>{s.widgetTitle ?? "Care plan · this month"}</b>
        {(s.items ?? [["Core & plugins updated", "✓"], ["Daily backups verified", "✓"], ["Uptime monitor", "OK"], ["Broken-link scan", "2 fixed"]]).map(([a, b]: string[]) => row(a, <b style={{ color: p.ac }}>{b}</b>, a))}</div>);
    case "serp": return (
      <div style={{ ...card, background: "#fff", color: "#202124", fontFamily: "Arial, sans-serif" }}>
        <div style={{ fontSize: 12, color: "#4d5156" }}>{s.url}</div>
        <div style={{ fontSize: 17, color: "#1a0dab", margin: "3px 0" }}>{s.serpTitle ?? `${s.brand} — ${s.headline}`}</div>
        <div style={{ fontSize: 12.5, color: "#4d5156", lineHeight: 1.5 }}>{s.serpDesc ?? s.sub}</div>
        <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 12.5, color: "#1a0dab" }}>{(s.sitelinks ?? ["Services", "Pricing", "Contact"]).map((x: string) => <span key={x}>{x}</span>)}</div></div>);
    case "plans": return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>{(s.plans ?? [["Starter", "$19"], ["Team", "$49"]]).map(([n, v]: string[], i: number) => (
        <div key={n} style={{ ...card, padding: 14, outline: i === 1 ? `2px solid ${p.ac}` : undefined }}><div style={{ ...mono, fontSize: 10.5, opacity: 0.6 }}>{n}</div><div style={{ ...wide, fontSize: 26, fontWeight: 800 }}>{v}<span style={{ fontSize: 12, fontWeight: 400 }}>/mo</span></div><Lines n={3} h={5} gap={6} /></div>))}</div>);
    case "migrate": return (
      <div style={card}><b style={{ fontSize: 14 }}>{s.widgetTitle ?? "Migration checklist"}</b>
        {(s.items ?? ["Content & media exported", "301 redirects mapped", "Forms & analytics re-connected", "DNS switched, SSL issued"]).map((l: string) => row(<><span style={{ color: p.ac }}>✓</span> {l}</>, "", l))}</div>);
    default: return <Pic p={p} seed={s.seed ?? 1} r={14} style={{ height: 250 }} label={s.picLabel} />;
  }
}

export function Site({ s }: { s: S }) {
  const { p } = s;
  const site = (
    <div style={{ background: p.bg, color: p.fg, padding: "20px 34px 34px", fontFamily: "var(--font-archivo), system-ui" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 46 }}>
        <Logo brand={s.brand} c={p.fg} />
        <div style={{ display: "flex", gap: 22, fontSize: 13, opacity: 0.75 }}>{(s.nav ?? ["Services", "About", "Work", "Contact"]).map((n: string) => <span key={n}>{n}</span>)}</div>
        <Btn p={p} sm>{s.navCta ?? "Get in touch"}</Btn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 34, alignItems: "center" }}>
        <div>
          {s.kicker && <div style={{ ...mono, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: p.ac, marginBottom: 14 }}>{s.kicker}</div>}
          <h4 style={{ ...(s.serifHead ? serif : wide), fontSize: s.serifHead ? 54 : 44, lineHeight: 0.98, fontWeight: s.serifHead ? 400 : 800, letterSpacing: s.serifHead ? 0 : -1.2, margin: 0 }}>{s.headline}</h4>
          <p style={{ fontSize: 15, lineHeight: 1.5, opacity: 0.75, margin: "18px 0 24px", maxWidth: 420 }}>{s.sub}</p>
          <div style={{ display: "flex", gap: 10 }}><Btn p={p}>{s.cta ?? "Get started"} →</Btn>{s.cta2 && <Btn p={p} ghost>{s.cta2}</Btn>}</div>
        </div>
        <div style={{ position: "relative" }}>
          {s.widget && s.widget !== "pic" ? <><Pic p={p} seed={s.seed ?? 2} r={16} style={{ position: "absolute", inset: "-14px -14px 40px 40px", opacity: 0.9 }} /><div style={{ position: "relative" }}><Widget s={s} /></div></> : <Widget s={s} />}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 40 }}>
        {(s.cards ?? ["Feature one", "Feature two", "Feature three"]).map((c: string, i: number) => (
          <div key={c} style={{ borderRadius: 12, overflow: "hidden", background: p.fg + "08", border: `1px solid ${p.fg}14` }}>
            <Pic p={p} seed={i + 3} r={0} style={{ height: 84 }} />
            <div style={{ padding: 12 }}><b style={{ fontSize: 13.5 }}>{c}</b><div style={{ marginTop: 8 }}><Lines n={2} w={[90, 60]} h={5} gap={5} /></div></div>
          </div>))}
      </div>
    </div>
  );
  if (s.mobile) {
    return (
      <div style={{ display: "flex", gap: 30, alignItems: "flex-end" }}>
        <div style={{ flex: 1 }}><Browser url={s.url} badge={s.platform}>{site}</Browser></div>
        <Phone w={220} bg={p.bg}>
          <div style={{ padding: "38px 16px 16px", color: p.fg }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Logo brand={s.brand} c={p.fg} size={14} /><span style={{ fontSize: 18 }}>☰</span></div>
            <h5 style={{ ...wide, fontSize: 24, lineHeight: 1, fontWeight: 800, margin: "26px 0 10px" }}>{s.headline}</h5>
            <Lines n={3} h={5} gap={6} />
            <div style={{ margin: "16px 0" }}><Btn p={p} sm>{s.cta ?? "Get started"}</Btn></div>
            <Pic p={p} seed={4} style={{ height: 120 }} />
            <div style={{ display: "grid", gap: 8, marginTop: 10 }}>{(s.cards ?? []).slice(0, 2).map((c: string) => <div key={c} style={{ fontSize: 12, fontWeight: 600, padding: 10, borderRadius: 10, background: p.fg + "0c" }}>{c}</div>)}</div>
          </div>
        </Phone>
      </div>
    );
  }
  return <Browser url={s.url} badge={s.platform}>{site}</Browser>;
}

/* ── 2. Store / product page ───────────────────────────────── */
export function Store({ s }: { s: S }) {
  const { p } = s;
  if (s.mode === "collection") {
    return (
      <Browser url={s.url} badge={s.platform}>
        <div style={{ background: p.bg, color: p.fg, padding: "20px 30px 30px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><Logo brand={s.brand} c={p.fg} /><span style={{ fontSize: 13, opacity: 0.7 }}>Shop · Journal · Cart (2)</span></div>
          <div style={{ ...wide, fontSize: 34, fontWeight: 800, margin: "30px 0 6px" }}>{s.collection ?? "New arrivals"}</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>{(s.filters ?? ["All", "Bestsellers", "Under $50", "Gift sets"]).map((f: string, i: number) => <Chip key={f} bg={i ? p.fg + "10" : p.fg} fg={i ? p.fg : p.bg}>{f}</Chip>)}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            {(s.products ?? [["Product one", "$32"], ["Product two", "$45"], ["Product three", "$28"], ["Product four", "$60"]]).map(([n, v]: string[], i: number) => (
              <div key={n}><Pic p={p} seed={i} style={{ aspectRatio: "4/5" }} label={i === 0 ? "NEW" : undefined} /><div style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>{n}</div><div style={{ fontSize: 13, opacity: 0.7 }}>{v}</div></div>))}
          </div>
        </div>
      </Browser>
    );
  }
  return (
    <Browser url={s.url} badge={s.platform}>
      <div style={{ background: p.bg, color: p.fg, padding: "20px 30px 34px", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}><Logo brand={s.brand} c={p.fg} /><span style={{ fontSize: 13, opacity: 0.7 }}>Shop · About · Cart ({s.mode === "cart" ? 2 : 0})</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 34 }}>
          <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 10 }}>
            <div style={{ display: "grid", gap: 10, alignContent: "start" }}>{[1, 2, 3, 4].map((i) => <Pic key={i} p={p} seed={i} r={8} style={{ aspectRatio: "1", outline: i === 1 ? `2px solid ${p.fg}` : undefined }} />)}</div>
            <Pic p={p} seed={0} r={14} style={{ aspectRatio: "4/5" }} label={s.imageLabel} />
          </div>
          <div>
            <div style={{ ...mono, fontSize: 11, opacity: 0.6, letterSpacing: 1 }}>{s.crumb ?? "SHOP / NEW"}</div>
            <h4 style={{ ...wide, fontSize: 32, fontWeight: 800, lineHeight: 1.02, margin: "8px 0" }}>{s.product}</h4>
            <div style={{ fontSize: 20, fontWeight: 600 }}>{s.price}</div>
            <p style={{ fontSize: 14, lineHeight: 1.55, opacity: 0.8, margin: "14px 0" }}>{s.blurb}</p>
            <div style={{ ...mono, fontSize: 11, opacity: 0.6, marginBottom: 6 }}>{s.variantLabel ?? "SIZE"}</div>
            <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>{(s.variants ?? ["S", "M", "L"]).map((v: string, i: number) => <span key={v} style={{ padding: "7px 13px", borderRadius: 8, fontSize: 13, border: `1.5px solid ${i === 1 ? p.fg : p.fg + "25"}` }}>{v}</span>)}</div>
            <div style={{ display: "flex", gap: 8 }}><span style={{ flex: 1, textAlign: "center", padding: "13px 0", borderRadius: 99, background: p.ac, color: p.bg, fontWeight: 700 }}>{s.cta ?? "Add to cart"}</span><span style={{ padding: "13px 18px", borderRadius: 99, border: `1.5px solid ${p.fg}30` }}>♡</span></div>
            <ul style={{ listStyle: "none", padding: 0, margin: "18px 0 0", fontSize: 13.5 }}>{(s.bullets ?? []).map((b: string) => <li key={b} style={{ padding: "8px 0", borderTop: `1px solid ${p.fg}15` }}>✦ {b}</li>)}</ul>
          </div>
        </div>
        {s.mode === "cart" && (
          <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 330, background: "#fff", color: "#111", boxShadow: "-20px 0 40px -10px rgba(0,0,0,.3)", padding: 22 }}>
            <b style={{ fontSize: 16 }}>Your cart</b>
            <div style={{ ...mono, fontSize: 11, margin: "12px 0", padding: "8px 10px", borderRadius: 8, background: p.ac + "22" }}>{s.freeShip ?? "You're $12 away from free shipping"}<div style={{ height: 5, background: "#0001", borderRadius: 9, marginTop: 6 }}><div style={{ width: "78%", height: 5, borderRadius: 9, background: p.ac }} /></div></div>
            {[[s.product, s.price], ["Travel size add-on", "$14"]].map(([n, v], i) => <div key={n} style={{ display: "flex", gap: 10, padding: "10px 0", borderTop: "1px solid #0001" }}><Pic p={p} seed={i} r={6} style={{ width: 48, height: 56 }} /><div style={{ flex: 1, fontSize: 13 }}><b>{n}</b><div style={{ opacity: 0.6 }}>Qty 1</div></div><span style={{ fontSize: 13 }}>{v}</span></div>)}
            <div style={{ fontSize: 12.5, padding: "10px 12px", borderRadius: 10, border: "1px dashed #0003", margin: "8px 0 14px" }}><b>Pairs well with</b> · {s.upsell ?? "Matching accessory — $9"} <u>Add</u></div>
            <div style={{ textAlign: "center", padding: "12px 0", borderRadius: 99, background: "#111", color: "#fff", fontWeight: 700 }}>Checkout securely</div>
          </div>
        )}
      </div>
    </Browser>
  );
}

/* ── 3. Social ─────────────────────────────────────────────── */
export function Social({ s }: { s: S }) {
  const { p } = s;
  const posts: string[][] = s.posts ?? [];
  const tile = (t: string[], i: number, h?: number) => (
    <Pic key={i} p={{ ...p, bg: i % 3 === 1 ? p.ac : p.bg, mu: i % 2 ? p.mu : p.ac }} seed={i} r={s.round ?? 4} style={{ aspectRatio: h ? undefined : "1", height: h }}>
      <div style={{ position: "absolute", inset: 0, padding: 12, display: "flex", flexDirection: "column", justifyContent: "flex-end", color: i % 3 === 1 ? p.bg : p.fg }}>
        {t[1] && <span style={{ ...mono, fontSize: 9.5, letterSpacing: 1, opacity: 0.8 }}>{t[1]}</span>}
        <span style={{ ...wide, fontWeight: 800, fontSize: 12.5, lineHeight: 1.05, overflowWrap: "anywhere", textShadow: i % 3 === 1 ? undefined : "0 1px 0 #fff4" }}>{t[0]}</span>
      </div>
    </Pic>
  );
  if (s.mode === "tiktok") {
    return (
      <div style={{ display: "flex", gap: 22, justifyContent: "center" }}>
        {posts.slice(0, 3).map((t, i) => (
          <Phone key={i} w={230} bg={p.fg}>
            <Pic p={p} seed={i + 1} r={0} style={{ position: "absolute", inset: 0 }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, #000a)" }} />
            <div style={{ position: "absolute", top: 70, left: 14, right: 14, textAlign: "center", ...wide, fontWeight: 800, fontSize: 19, lineHeight: 1.05, color: "#fff", textShadow: "0 2px 6px #0008" }}>{t[0]}</div>
            <div style={{ position: "absolute", right: 10, bottom: 90, display: "grid", gap: 14, color: "#fff", fontSize: 18, textAlign: "center" }}>♥<span>💬</span><span>↗</span></div>
            <div style={{ position: "absolute", left: 12, right: 50, bottom: 22, color: "#fff", fontSize: 11.5, lineHeight: 1.35 }}><b>@{s.handle}</b><div style={{ opacity: 0.85 }}>{t[1]}</div></div>
          </Phone>))}
      </div>
    );
  }
  if (s.mode === "linkedin" || s.mode === "facebook") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {posts.slice(0, 2).map((t, i) => (
          <div key={i} style={{ background: "#fff", color: "#1d1d1f", borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 40px -18px rgba(0,0,0,.35)" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center", padding: 14 }}><span style={{ width: 38, height: 38, borderRadius: s.mode === "linkedin" ? 8 : 99, background: p.ac, color: p.bg, display: "grid", placeItems: "center", fontWeight: 800 }}>{s.brand[0]}</span><div style={{ fontSize: 13 }}><b>{s.brand}</b><div style={{ opacity: 0.55, fontSize: 11.5 }}>{s.mode === "linkedin" ? "Company page · 2d" : "Sponsored · Page"}</div></div></div>
            <p style={{ fontSize: 13, lineHeight: 1.5, padding: "0 14px 12px", margin: 0 }}>{t[1]}</p>
            {tile([t[0], t[2] ?? ""], i, 220)}
            <div style={{ display: "flex", justifyContent: "space-around", padding: 10, fontSize: 12.5, opacity: 0.65, borderTop: "1px solid #0001" }}><span>Like</span><span>Comment</span><span>{s.mode === "linkedin" ? "Repost" : "Share"}</span></div>
          </div>))}
      </div>
    );
  }
  if (s.mode === "pinterest") {
    return (
      <div style={{ columns: 4, columnGap: 12, background: "#fff", padding: 16, borderRadius: 14 }}>
        {posts.map((t, i) => <div key={i} style={{ breakInside: "avoid", marginBottom: 12 }}>{tile(t, i, [260, 190, 230, 170, 250, 200, 220, 180][i % 8])}<div style={{ fontSize: 11.5, fontWeight: 600, color: "#222", padding: "6px 2px" }}>{t[1] || s.brand}</div></div>)}
      </div>
    );
  }
  if (s.mode === "youtube") {
    return (
      <Browser url={`youtube.com/@${s.handle}`}>
        <div style={{ background: "#fff", color: "#0f0f0f", padding: "0 0 24px" }}>
          <Pic p={p} seed={2} r={0} style={{ height: 120 }}><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", ...wide, fontWeight: 800, fontSize: 30, color: p.bg }}>{s.banner ?? s.brand}</div></Pic>
          <div style={{ display: "flex", gap: 16, alignItems: "center", padding: "16px 24px" }}><span style={{ width: 72, height: 72, borderRadius: 99, background: p.ac, color: p.bg, display: "grid", placeItems: "center", fontSize: 28, fontWeight: 800 }}>{s.brand[0]}</span><div><b style={{ fontSize: 22 }}>{s.brand}</b><div style={{ fontSize: 13, opacity: 0.6 }}>@{s.handle} · {s.channelLine ?? "New channel"}</div></div><span style={{ marginLeft: "auto", background: "#0f0f0f", color: "#fff", padding: "9px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600 }}>Subscribe</span></div>
          <div style={{ display: "flex", gap: 22, padding: "0 24px 14px", fontSize: 13.5, fontWeight: 600, borderBottom: "1px solid #0001" }}>{["Home", "Videos", "Shorts", "Playlists"].map((t, i) => <span key={t} style={{ opacity: i ? 0.55 : 1, borderBottom: i ? undefined : "2px solid #000", paddingBottom: 8 }}>{t}</span>)}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, padding: "16px 24px 0" }}>{posts.slice(0, 4).map((t, i) => <div key={i}><Thumb p={p} title={t[0]} seed={i} /><div style={{ fontSize: 12, fontWeight: 600, marginTop: 6 }}>{t[1]}</div></div>)}</div>
        </div>
      </Browser>
    );
  }
  // instagram-style grid
  return (
    <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 26, alignItems: "start" }}>
      <Phone w={300} bg="#fff">
        <div style={{ padding: "40px 12px 10px", color: "#111" }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}><span style={{ width: 58, height: 58, borderRadius: 99, background: p.ac, color: p.bg, display: "grid", placeItems: "center", fontSize: 22, fontWeight: 800, outline: "2px solid #E1306C", outlineOffset: 2 }}>{s.brand[0]}</span><div style={{ fontSize: 12 }}><b style={{ fontSize: 14 }}>{s.handle}</b><div style={{ opacity: 0.7, marginTop: 2 }}>{s.bio}</div></div></div>
          <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>{(s.highlights ?? ["Shop", "Tips", "Reviews", "FAQ"]).map((h: string) => <div key={h} style={{ textAlign: "center", fontSize: 9.5 }}><span style={{ display: "block", width: 40, height: 40, borderRadius: 99, border: "1.5px solid #ccc", background: p.mu, marginBottom: 3 }} />{h}</div>)}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 2 }}>{posts.slice(0, 9).map((t, i) => tile(t, i))}</div>
        </div>
      </Phone>
      <div style={{ display: "grid", gap: 14 }}>
        {s.postCaption && <div style={{ background: "#fff", color: "#111", borderRadius: 14, padding: 18, boxShadow: "0 16px 40px -18px rgba(0,0,0,.3)" }}>
          <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 8 }}>CAPTION · POST 01</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: 0, whiteSpace: "pre-line" }}>{s.postCaption}</p>
        </div>}
        {s.plan && <div style={{ background: "#fff", color: "#111", borderRadius: 14, padding: 18, boxShadow: "0 16px 40px -18px rgba(0,0,0,.3)" }}>
          <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 8 }}>{s.planTitle ?? "CONTENT PILLARS"}</div>
          {s.plan.map(([a, b]: string[]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, padding: "7px 0", borderTop: "1px solid #0001" }}><b>{a}</b><span style={{ opacity: 0.65, textAlign: "right" }}>{b}</span></div>)}
        </div>}
      </div>
    </div>
  );
}

/* ── 4. Thumbnails ─────────────────────────────────────────── */
export const Thumb = ({ p, title, seed = 0, big }: { p: P; title: string; seed?: number; big?: boolean }) => (
  <Pic p={{ ...p, bg: seed % 2 ? p.ac : p.fg, mu: seed % 2 ? p.fg : p.ac }} seed={seed} r={10} style={{ aspectRatio: "16/9" }}>
    <div style={{ position: "absolute", inset: 0, padding: big ? 18 : 9, display: "flex", alignItems: "flex-end" }}>
      <span style={{ ...wide, fontWeight: 900, fontSize: big ? 34 : 14, lineHeight: 0.95, color: "#fff", textTransform: "uppercase", textShadow: "0 3px 0 #000, 0 0 12px #0008", WebkitTextStroke: big ? "1px #000" : undefined, maxWidth: "70%" }}>{title}</span>
    </div>
    <span style={{ ...mono, position: "absolute", right: 8, bottom: 8, fontSize: big ? 12 : 9, background: "#000c", color: "#fff", padding: "1px 5px", borderRadius: 4 }}>{["12:41", "8:03", "21:15", "6:58"][seed % 4]}</span>
  </Pic>
);
export function Thumbs({ s }: { s: S }) {
  const t: string[][] = s.items;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 18, background: "#fff", padding: 20, borderRadius: 16 }}>
      <div><Thumb p={s.p} title={t[0][0]} big /><div style={{ fontSize: 15, fontWeight: 700, color: "#0f0f0f", marginTop: 10 }}>{t[0][1]}</div><div style={{ fontSize: 12.5, color: "#606060" }}>{s.brand} · sample thumbnail</div></div>
      <div style={{ display: "grid", gap: 12 }}>{t.slice(1, 4).map((x, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 10 }}><Thumb p={s.p} title={x[0]} seed={i + 1} /><div style={{ fontSize: 12.5, fontWeight: 600, color: "#0f0f0f" }}>{x[1]}<div style={{ fontWeight: 400, color: "#606060", marginTop: 4 }}>{s.brand}</div></div></div>)}</div>
    </div>
  );
}

/* ── 5. Ads ────────────────────────────────────────────────── */
export function Ads({ s }: { s: S }) {
  const { p } = s;
  if (s.mode === "search") {
    return (
      <Browser url={`google.com/search?q=${encodeURIComponent(s.query)}`}>
        <div style={{ background: "#fff", color: "#202124", padding: "22px 30px", fontFamily: "Arial, sans-serif" }}>
          <div style={{ border: "1px solid #dfe1e5", borderRadius: 99, padding: "10px 18px", fontSize: 14, width: 520, marginBottom: 22 }}>{s.query}</div>
          {s.ads.map((a: string[], i: number) => (
            <div key={i} style={{ marginBottom: 22, maxWidth: 640 }}>
              <div style={{ fontSize: 12.5 }}><b>Sponsored</b></div>
              <div style={{ fontSize: 12.5, color: "#4d5156" }}>{s.url}</div>
              <div style={{ fontSize: 19, color: "#1a0dab", margin: "2px 0 3px" }}>{a[0]}</div>
              <div style={{ fontSize: 13.5, color: "#4d5156", lineHeight: 1.5 }}>{a[1]}</div>
              {i === 0 && <div style={{ display: "flex", gap: 18, marginTop: 6, fontSize: 13.5, color: "#1a0dab" }}>{(s.sitelinks ?? []).map((x: string) => <span key={x}>{x}</span>)}</div>}
            </div>))}
          <div style={{ ...mono, fontSize: 11, color: "#777", borderTop: "1px solid #eee", paddingTop: 12 }}>Keywords: {s.keywords}</div>
        </div>
      </Browser>
    );
  }
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.ads.length},1fr)`, gap: 18 }}>
      {s.ads.map((a: string[], i: number) => (
        <div key={i} style={{ background: "#fff", color: "#1c1e21", borderRadius: 12, overflow: "hidden", boxShadow: "0 18px 40px -18px rgba(0,0,0,.35)" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", padding: 12 }}><span style={{ width: 32, height: 32, borderRadius: 99, background: p.ac, color: p.bg, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 13 }}>{s.brand[0]}</span><div style={{ fontSize: 12 }}><b>{s.brand}</b><div style={{ opacity: 0.55, fontSize: 11 }}>Sponsored</div></div><span style={{ ...mono, marginLeft: "auto", fontSize: 9.5, padding: "2px 6px", borderRadius: 4, background: "#f0f2f5" }}>{["A", "B", "C"][i]}</span></div>
          <p style={{ fontSize: 12.5, lineHeight: 1.45, padding: "0 12px 10px", margin: 0 }}>{a[1]}</p>
          <Pic p={{ ...p, bg: i === 1 ? p.ac : p.bg }} seed={i + 1} r={0} style={{ aspectRatio: s.vertical ? "4/5" : "1" }}>
            <div style={{ position: "absolute", inset: 0, padding: 16, display: "flex", flexDirection: "column", justifyContent: "space-between", color: i === 1 ? p.bg : p.fg }}>
              <span style={{ ...wide, fontWeight: 900, fontSize: 24, lineHeight: 0.98 }}>{a[0]}</span>
              {s.video && <span style={{ alignSelf: "center", width: 52, height: 52, borderRadius: 99, background: "#fffd", color: "#111", display: "grid", placeItems: "center", fontSize: 20 }}>▶</span>}
              <span style={{ ...mono, fontSize: 10 }}>{a[3] ?? ""}</span>
            </div>
          </Pic>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: "#f0f2f5" }}><div style={{ fontSize: 12.5 }}><div style={{ opacity: 0.55, fontSize: 10.5 }}>{s.domain}</div><b>{a[2]}</b></div><span style={{ fontSize: 12, fontWeight: 600, padding: "7px 12px", borderRadius: 6, background: "#e4e6eb" }}>{s.cta ?? "Shop now"}</span></div>
        </div>))}
    </div>
  );
}

/* ── 6. Video edit ─────────────────────────────────────────── */
export function Video({ s }: { s: S }) {
  const { p } = s;
  const scenes: string[] = s.scenes;
  const vertical = s.format === "9:16";
  const tracks = [["V2", p.ac, [[8, 22], [46, 14], [72, 18]]], ["V1", p.mu, [[0, 30], [30, 26], [56, 24], [80, 20]]], ["T", "#ffffff", [[4, 20], [34, 22], [62, 30]]], ["A1", "#5B8DEF", [[0, 100]]], ["A2", "#7CF2C4", [[0, 60]]]] as const;
  return (
    <div style={{ background: "#151517", color: "#e9e9ea", borderRadius: 16, padding: 18, ...mono, fontSize: 11 }}>
      <div style={{ display: "grid", gridTemplateColumns: vertical ? "1fr 240px 1fr" : "1fr", gap: 16, alignItems: "center" }}>
        {vertical && <Storyboard s={s} cols={1} />}
        <div style={{ position: "relative", aspectRatio: vertical ? "9/16" : "16/9", borderRadius: 10, overflow: "hidden" }}>
          <Pic p={p} seed={2} r={0} style={{ position: "absolute", inset: 0 }} />
          {s.lowerThird && <div style={{ position: "absolute", left: 22, top: 22, background: p.ac, color: p.bg, padding: "6px 12px", ...wide, fontWeight: 800, fontSize: 15 }}>{s.lowerThird}</div>}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: vertical ? 70 : 26, textAlign: "center", padding: "0 20px" }}><span style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: vertical ? 18 : 22, background: "#000b", color: "#fff", padding: "4px 10px", borderRadius: 6, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone", lineHeight: 1.6 }}>{s.subtitle ?? scenes[0]}</span></div>
          <span style={{ position: "absolute", right: 10, top: 10, background: "#000a", padding: "2px 6px", borderRadius: 4 }}>{s.format ?? "16:9"} · {s.duration ?? "0:30"}</span>
        </div>
        {vertical && <div style={{ display: "grid", gap: 8 }}>{(s.notes ?? []).map((n: string) => <div key={n} style={{ padding: 10, borderRadius: 8, background: "#222" }}>{n}</div>)}</div>}
      </div>
      <div style={{ marginTop: 14, display: "grid", gap: 4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", opacity: 0.5, paddingLeft: 30 }}>{["00:00", "00:05", "00:10", "00:15", "00:20", "00:25", "00:30"].map((t) => <span key={t}>{t}</span>)}</div>
        {tracks.map(([n, c, clips]) => (
          <div key={n} style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 22, opacity: 0.6 }}>{n}</span>
            <div style={{ position: "relative", flex: 1, height: 18, background: "#222", borderRadius: 4 }}>{clips.map(([x, w], i) => <i key={i} style={{ position: "absolute", left: `${x}%`, width: `${w - 0.6}%`, top: 2, bottom: 2, borderRadius: 3, background: c, opacity: n === "T" ? 0.35 : 0.8 }} />)}</div></div>))}
      </div>
      {!vertical && <div style={{ marginTop: 14 }}><Storyboard s={s} cols={4} /></div>}
    </div>
  );
}
function Storyboard({ s, cols }: { s: S; cols: number }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 10 }}>
      {(s.scenes as string[]).slice(0, 4).map((sc, i) => (
        <div key={i} style={{ background: "#1f1f22", borderRadius: 8, padding: 8 }}>
          <Pic p={s.p} seed={i + 3} r={5} style={{ aspectRatio: "16/9" }} />
          <div style={{ marginTop: 6, lineHeight: 1.4 }}><span style={{ color: s.p.ac }}>{String(i + 1).padStart(2, "0")}</span> {sc}</div>
        </div>))}
    </div>
  );
}

/* ── 7. Email ──────────────────────────────────────────────── */
export function Email({ s }: { s: S }) {
  const { p } = s;
  return (
    <div style={{ display: "grid", gridTemplateColumns: s.flow ? "1fr 300px" : "1fr", gap: 22, alignItems: "start" }}>
      <div style={{ background: "#F3F2EF", borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 50px -20px rgba(0,0,0,.35)" }}>
        <div style={{ background: "#fff", padding: "12px 18px", fontSize: 13, color: "#222", borderBottom: "1px solid #0001" }}>
          <div><b>{s.brand}</b> <span style={{ opacity: 0.5 }}>&lt;hello@{s.domain}&gt;</span></div>
          <div style={{ fontWeight: 700, marginTop: 2 }}>{s.subject}</div><div style={{ opacity: 0.55 }}>{s.preheader}</div>
        </div>
        <div style={{ width: 540, margin: "22px auto", background: p.bg, color: p.fg }}>
          <div style={{ textAlign: "center", padding: 18 }}><Logo brand={s.brand} c={p.fg} /></div>
          <Pic p={p} seed={1} r={0} style={{ height: 200 }}><div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", textAlign: "center", padding: 30 }}><span style={{ ...wide, fontWeight: 900, fontSize: 36, lineHeight: 0.95, color: p.bg, textShadow: "0 2px 12px #0005" }}>{s.headline}</span></div></Pic>
          <div style={{ padding: "24px 34px", fontSize: 14.5, lineHeight: 1.6 }}>
            <p style={{ margin: 0 }}>{s.body}</p>
            <div style={{ textAlign: "center", margin: "20px 0" }}><Btn p={p}>{s.cta}</Btn></div>
            {s.products && <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>{s.products.map((x: string, i: number) => <div key={x} style={{ textAlign: "center", fontSize: 12 }}><Pic p={p} seed={i + 2} r={8} style={{ aspectRatio: "1", marginBottom: 6 }} />{x}</div>)}</div>}
          </div>
          <div style={{ ...mono, fontSize: 10, textAlign: "center", padding: 16, opacity: 0.55, borderTop: `1px solid ${p.fg}15` }}>You&apos;re receiving this because you subscribed · Unsubscribe</div>
        </div>
      </div>
      {s.flow && (
        <div style={{ background: "#fff", color: "#111", borderRadius: 14, padding: 18, boxShadow: "0 16px 40px -18px rgba(0,0,0,.3)" }}>
          <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 10 }}>{s.flowTitle ?? "AUTOMATED FLOW"}</div>
          {s.flow.map((f: string, i: number) => (
            <div key={f}><div style={{ fontSize: 12.5, padding: "9px 11px", borderRadius: 9, background: i % 2 ? "#f4f4f2" : p.ac + "22", borderLeft: `3px solid ${i % 2 ? "#bbb" : p.ac}` }}>{f}</div>{i < s.flow.length - 1 && <div style={{ textAlign: "center", opacity: 0.4, lineHeight: "18px" }}>↓</div>}</div>))}
        </div>
      )}
    </div>
  );
}

/* ── 8. Automation flow ────────────────────────────────────── */
export function Flow({ s }: { s: S }) {
  const { p } = s;
  const steps: string[][] = s.steps;
  return (
    <div style={{ background: s.dark ? "#14151a" : "#F6F5F2", color: s.dark ? "#eee" : "#1a1a1a", borderRadius: 16, padding: 24, backgroundImage: `radial-gradient(${s.dark ? "#ffffff14" : "#00000014"} 1px, transparent 1px)`, backgroundSize: "18px 18px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div style={{ ...mono, fontSize: 11.5 }}><b>{s.title}</b> <span style={{ opacity: 0.55 }}>· built in {s.tool}</span></div>
        <Chip bg="#30A46C" fg="#fff">● Active</Chip>
      </div>
      <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", rowGap: 18 }}>
        {steps.map(([app, action, note], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 150, background: s.dark ? "#1f2027" : "#fff", borderRadius: 14, padding: 12, boxShadow: "0 10px 24px -14px rgba(0,0,0,.4)", border: i === s.branchAt ? `2px solid ${p.ac}` : `1px solid ${s.dark ? "#333" : "#0001"}` }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 28, height: 28, borderRadius: 8, background: [p.ac, "#5B8DEF", "#F5A524", "#7C66DC", "#30A46C", "#E5484D"][i % 6], color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12 }}>{app.slice(0, 2)}</span><b style={{ fontSize: 12.5 }}>{app}</b></div>
              <div style={{ fontSize: 11.5, marginTop: 8, lineHeight: 1.35, opacity: 0.8 }}>{action}</div>
              {note && <div style={{ ...mono, fontSize: 9.5, marginTop: 6, color: p.ac }}>{note}</div>}
            </div>
            {i < steps.length - 1 && <span style={{ width: 26, height: 2, background: s.dark ? "#555" : "#bbb", position: "relative" }}><i style={{ position: "absolute", right: -2, top: -4, borderLeft: `6px solid ${s.dark ? "#555" : "#bbb"}`, borderTop: "5px solid transparent", borderBottom: "5px solid transparent" }} /></span>}
          </div>))}
      </div>
      {s.log && (
        <div style={{ marginTop: 20, background: "#0d0e12", color: "#cfd6e4", borderRadius: 10, padding: 14, ...mono, fontSize: 11, lineHeight: 1.7 }}>
          {s.log.map((l: string, i: number) => <div key={i}><span style={{ color: "#7CF2C4" }}>✓</span> <span style={{ opacity: 0.5 }}>{`09:${String(14 + i).padStart(2, "0")}:0${i}`}</span> {l}</div>)}
        </div>
      )}
    </div>
  );
}

/* ── 9. Chat ───────────────────────────────────────────────── */
export function Chat({ s }: { s: S }) {
  const { p } = s;
  const widget = (
    <div style={{ width: 360, background: "#fff", color: "#1a1a1a", borderRadius: 18, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(0,0,0,.45)" }}>
      <div style={{ background: p.ac, color: p.bg, padding: "14px 16px", display: "flex", gap: 10, alignItems: "center" }}><span style={{ width: 34, height: 34, borderRadius: 99, background: p.bg, color: p.ac, display: "grid", placeItems: "center", fontWeight: 800 }}>{s.bot[0]}</span><div><b style={{ fontSize: 14 }}>{s.bot}</b><div style={{ fontSize: 11, opacity: 0.85 }}>{s.botLine ?? "AI assistant · replies instantly"}</div></div></div>
      <div style={{ padding: 14, display: "grid", gap: 8, background: "#F7F7F5" }}>
        {(s.messages as string[][]).map(([who, t], i) => (
          <div key={i} style={{ justifySelf: who === "u" ? "end" : "start", maxWidth: "84%", fontSize: 12.5, lineHeight: 1.45, padding: "8px 11px", borderRadius: 14, background: who === "u" ? p.fg : who === "sys" ? "transparent" : "#fff", color: who === "u" ? p.bg : who === "sys" ? "#888" : "#1a1a1a", boxShadow: who === "b" ? "0 1px 2px #0001" : undefined, ...(who === "sys" ? { ...mono, fontSize: 10, justifySelf: "center" } : {}) }}>{t}</div>))}
        {s.quick && <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{s.quick.map((q: string) => <span key={q} style={{ fontSize: 11.5, padding: "6px 10px", borderRadius: 99, border: `1px solid ${p.ac}`, color: p.ac, background: "#fff" }}>{q}</span>)}</div>}
      </div>
      <div style={{ padding: "10px 14px", fontSize: 12, color: "#999", borderTop: "1px solid #eee" }}>Type a message…</div>
    </div>
  );
  return (
    <Stage bg={p.mu} pad={30} style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 28, alignItems: "center" }}>
      {widget}
      <div style={{ color: p.fg }}>
        <div style={{ ...mono, fontSize: 11, opacity: 0.7, marginBottom: 10 }}>{s.sideTitle ?? "WHAT IT'S CONNECTED TO"}</div>
        {(s.side as string[][]).map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "10px 0", borderTop: `1px solid ${p.fg}25`, fontSize: 14 }}><b>{a}</b><span style={{ opacity: 0.75, textAlign: "right" }}>{b}</span></div>)}
      </div>
    </Stage>
  );
}

/* ── 10. Documents ─────────────────────────────────────────── */
export function Doc({ s }: { s: S }) {
  const { p } = s;
  const paras: (string | string[])[] = s.paras ?? [];
  const body = paras.map((x, i) => Array.isArray(x)
    ? <h5 key={i} style={{ ...wide, fontSize: 15, fontWeight: 800, margin: "18px 0 6px" }}>{x[0]}</h5>
    : <p key={i} style={{ fontSize: 13, lineHeight: 1.65, margin: "0 0 10px" }}>{x}</p>);
  if (s.mode === "resume") {
    return (
      <Stage bg={p.mu} style={{ display: "flex", justifyContent: "center" }}>
        <Paper w={640} pad={0} style={{ display: "grid", gridTemplateColumns: "200px 1fr", overflow: "hidden" }}>
          <div style={{ background: p.fg, color: p.bg, padding: 26, fontSize: 12, lineHeight: 1.6 }}>
            <div style={{ width: 70, height: 70, borderRadius: 99, background: p.ac, marginBottom: 16 }} />
            {(s.side as string[][]).map(([h, t]) => <div key={h} style={{ marginBottom: 14 }}><div style={{ ...mono, fontSize: 10, color: p.ac, letterSpacing: 1 }}>{h}</div>{t}</div>)}
          </div>
          <div style={{ padding: 30 }}><div style={{ ...wide, fontSize: 30, fontWeight: 800, lineHeight: 1 }}>{s.title}</div><div style={{ ...mono, fontSize: 11, color: p.ac, margin: "6px 0 16px" }}>{s.meta}</div>{body}</div>
        </Paper>
      </Stage>
    );
  }
  return (
    <Stage bg={p.mu} style={{ display: "flex", gap: 26, justifyContent: "center", alignItems: "flex-start" }}>
      <Paper w={s.notes ? 560 : 640}>
        {s.letterhead && <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `2px solid ${p.ac}`, paddingBottom: 12, marginBottom: 22 }}><Logo brand={s.brand} c="#1d1b17" size={16} /><span style={{ ...mono, fontSize: 10, opacity: 0.6 }}>{s.letterhead}</span></div>}
        {s.kicker && <div style={{ ...mono, fontSize: 10.5, letterSpacing: 1.2, color: p.ac, marginBottom: 8, textTransform: "uppercase" }}>{s.kicker}</div>}
        <div style={{ ...(s.serifTitle ? serif : wide), fontSize: s.serifTitle ? 34 : 26, fontWeight: s.serifTitle ? 400 : 800, lineHeight: 1.05 }}>{s.title}</div>
        {s.meta && <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, margin: "8px 0 18px" }}>{s.meta}</div>}
        {s.hero && <Pic p={p} seed={2} r={6} style={{ height: 150, margin: "4px 0 16px" }} />}
        {body}
        {s.table && (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginTop: 8 }}><tbody>
            {(s.table as string[][]).map((r, i) => <tr key={i} style={{ borderTop: "1px solid #0002", fontWeight: i === s.table.length - 1 && s.tableTotal ? 700 : 400 }}>{r.map((c, j) => <td key={j} style={{ padding: "7px 4px", textAlign: j ? "right" : "left" }}>{c}</td>)}</tr>)}
          </tbody></table>
        )}
        {s.checklist && <div style={{ display: "grid", gap: 6 }}>{(s.checklist as string[]).map((c, i) => <div key={c} style={{ display: "flex", gap: 10, fontSize: 12.5, padding: "8px 10px", borderRadius: 6, background: "#0000000a" }}><b style={{ color: p.ac, ...mono }}>{String(i + 1).padStart(2, "0")}</b>{c}</div>)}</div>}
      </Paper>
      {s.notes && <div style={{ width: 260, display: "grid", gap: 10 }}>{(s.notes as string[]).map((n, i) => <div key={i} style={{ background: "#FFF5C2", color: "#4a3f00", fontSize: 12, lineHeight: 1.45, padding: 12, borderRadius: 4, boxShadow: "0 10px 20px -12px rgba(0,0,0,.3)", transform: `rotate(${i % 2 ? 1 : -1}deg)` }}>{n}</div>)}</div>}
    </Stage>
  );
}

/* ── 11. Editing / proofreading ────────────────────────────── */
export function Edit({ s }: { s: S }) {
  const { p } = s;
  return (
    <Stage bg={p.mu} style={{ display: "flex", justifyContent: "center", gap: 0 }}>
      <Paper w={560} style={{ ...serif, fontSize: 17, lineHeight: 1.75 }}>
        <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 14 }}>{s.meta}</div>
        {(s.lines as (string | [string, string?, string?])[][]).map((para, i) => (
          <p key={i} style={{ margin: "0 0 14px" }}>
            {para.map((seg, j) => typeof seg === "string" ? <span key={j}>{seg}</span> : (
              <span key={j}>
                {seg[0] && <del style={{ color: "#C2342D", textDecorationThickness: 1.5 }}>{seg[0]}</del>}
                {seg[1] && <ins style={{ color: "#1D7A4F", textDecoration: "underline", textDecorationThickness: 1.5 }}>{seg[1]}</ins>}
                {seg[2] && <sup style={{ ...mono, fontSize: 9, background: p.ac, color: "#fff", borderRadius: 3, padding: "0 3px", marginLeft: 2 }}>{seg[2]}</sup>}
              </span>))}
          </p>))}
      </Paper>
      <div style={{ width: 270, display: "grid", gap: 10, alignContent: "start", paddingTop: 30 }}>
        {(s.comments as string[][]).map(([k, t]) => (
          <div key={k} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}><span style={{ width: 18, height: 1, background: "#0004", marginTop: 14 }} />
            <div style={{ background: "#fff", color: "#222", borderRadius: 8, padding: "9px 11px", fontSize: 12, lineHeight: 1.45, boxShadow: "0 8px 20px -12px rgba(0,0,0,.35)", borderLeft: `3px solid ${p.ac}` }}><b style={{ ...mono, fontSize: 10, color: p.ac }}>{k} · {s.editor ?? "Editor"}</b><div>{t}</div></div></div>))}
      </div>
    </Stage>
  );
}

/* ── 12. Books ─────────────────────────────────────────────── */
export const Cover = ({ s, w = 220, seed = 0 }: { s: S; w?: number; seed?: number }) => {
  const { p } = s;
  return (
    <div style={{ width: w, aspectRatio: "2/3", position: "relative", borderRadius: "3px 8px 8px 3px", overflow: "hidden", boxShadow: "-8px 20px 40px -10px rgba(0,0,0,.5), inset 6px 0 10px -4px rgba(0,0,0,.35)" }}>
      <Pic p={{ ...p, bg: seed ? p.ac : p.fg, mu: seed ? p.fg : p.ac }} seed={seed + 1} r={0} style={{ position: "absolute", inset: 0 }} />
      <div style={{ position: "absolute", inset: 0, padding: w * 0.08, display: "flex", flexDirection: "column", justifyContent: "space-between", color: "#fff", textAlign: "center" }}>
        <span style={{ ...mono, fontSize: w * 0.04, letterSpacing: 2, opacity: 0.85 }}>{s.tag ?? "A NOVEL"}</span>
        <span style={{ ...serif, fontSize: w * 0.15, lineHeight: 0.95, textShadow: "0 2px 12px #0006" }}>{s.title}</span>
        <span style={{ ...wide, fontWeight: 700, fontSize: w * 0.055, letterSpacing: 2, textTransform: "uppercase" }}>{s.author}</span>
      </div>
    </div>
  );
};
export function Book({ s }: { s: S }) {
  const { p } = s;
  const spread = (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "#FFFDF8", color: "#222", borderRadius: 6, boxShadow: "0 30px 60px -20px rgba(0,0,0,.45)", position: "relative" }}>
      <i style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 30, transform: "translateX(-50%)", background: "linear-gradient(90deg, transparent, #0000001a, transparent)" }} />
      <div style={{ padding: "50px 40px 30px", ...serif, fontSize: 13, lineHeight: 1.62, textAlign: "justify", hyphens: "auto" }}>
        <p style={{ margin: 0 }}>{s.textA}</p>
        <div style={{ ...mono, fontSize: 9, textAlign: "center", marginTop: 24, opacity: 0.5 }}>{s.pageA ?? 14}</div>
      </div>
      <div style={{ padding: "50px 40px 30px", ...serif, fontSize: 13, lineHeight: 1.62, textAlign: "justify" }}>
        <div style={{ ...mono, fontSize: 9.5, letterSpacing: 2, textAlign: "center", opacity: 0.6 }}>{s.chapterNo ?? "CHAPTER TWO"}</div>
        <div style={{ ...serif, fontSize: 28, textAlign: "center", margin: "6px 0 20px", fontStyle: "italic" }}>{s.chapter}</div>
        <p style={{ margin: 0 }}><span style={{ float: "left", fontSize: 46, lineHeight: 0.85, padding: "4px 6px 0 0", color: p.ac }}>{s.textB?.[0]}</span>{s.textB?.slice(1)}</p>
      </div>
    </div>
  );
  if (s.mode === "cover") {
    return (
      <Stage bg={p.mu} style={{ display: "flex", gap: 30, alignItems: "center", justifyContent: "center" }}>
        <Cover s={s} w={250} />
        <Cover s={{ ...s, tag: s.tag2 ?? s.tag }} w={190} seed={1} />
        <div style={{ width: 250, color: p.fg, display: "grid", gap: 10 }}>
          <div style={{ ...mono, fontSize: 11, opacity: 0.7 }}>DIRECTION A / B · FULL WRAP</div>
          <div style={{ display: "flex", height: 150, borderRadius: 4, overflow: "hidden", boxShadow: "0 16px 30px -14px rgba(0,0,0,.45)" }}>
            <div style={{ flex: 1, background: p.fg, color: p.bg, padding: 10, fontSize: 8.5, lineHeight: 1.4 }}><Lines n={6} h={3} gap={4} c={p.bg} o={0.5} /><div style={{ marginTop: 12, width: 40, height: 22, background: "#fff" }} /></div>
            <div style={{ width: 16, background: p.ac }} />
            <Pic p={{ ...p, bg: p.fg, mu: p.ac }} seed={1} r={0} style={{ flex: 1 }} />
          </div>
          <div style={{ fontSize: 12.5, opacity: 0.8 }}>{s.coverNote ?? "Front, spine and back designed to the printer's template; thumbnail-tested at store size."}</div>
        </div>
      </Stage>
    );
  }
  if (s.mode === "kdp") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 22, alignItems: "start" }}>
        {spread}
        <div style={{ background: "#fff", color: "#222", borderRadius: 12, padding: 16, ...mono, fontSize: 11.5, boxShadow: "0 16px 40px -18px rgba(0,0,0,.3)" }}>
          <b style={{ fontSize: 12 }}>{s.panelTitle ?? "PRINT SETUP"}</b>
          {(s.specs ?? [["Trim", "6 × 9 in"], ["Bleed", "No bleed"], ["Margins", "0.75 in inside"], ["Pages", "284"], ["Paper", "Cream"], ["Files", "Print PDF + EPUB"]]).map(([a, b]: string[]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderTop: "1px solid #0001" }}><span style={{ opacity: 0.6 }}>{a}</span><b>{b}</b></div>)}
          <div style={{ marginTop: 10, padding: 8, borderRadius: 6, background: "#E9F7EF", color: "#1D7A4F" }}>✓ {s.check ?? "Previewer: no issues found"}</div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 26, alignItems: "center" }}>
      <Cover s={s} w={200} />
      {s.mode === "desc" ? (
        <div style={{ background: "#fff", color: "#111", borderRadius: 12, padding: 22, boxShadow: "0 16px 40px -18px rgba(0,0,0,.3)" }}>
          <div style={{ ...serif, fontSize: 26 }}>{s.title}</div><div style={{ fontSize: 13, color: "#0066c0", marginBottom: 12 }}>{s.author} (Author) · Paperback · Kindle</div>
          {(s.desc as string[]).map((d, i) => <p key={i} style={{ fontSize: 13.5, lineHeight: 1.6, margin: "0 0 10px", fontWeight: i === 0 ? 700 : 400 }}>{d}</p>)}
        </div>
      ) : spread}
    </div>
  );
}

/* ── 13. Brand ─────────────────────────────────────────────── */
const Mark = ({ p, size = 90, inv }: { p: P; size?: number; inv?: boolean }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden>
    <circle cx="50" cy="50" r="46" fill={inv ? p.bg : p.ac} />
    <path d="M30 66 Q50 18 70 66" stroke={inv ? p.ac : p.bg} strokeWidth="9" fill="none" strokeLinecap="round" />
    <circle cx="50" cy="40" r="7" fill={inv ? p.ac : p.bg} />
  </svg>
);
export function Brand({ s }: { s: S }) {
  const { p } = s;
  const palette: string[][] = s.palette ?? [[p.ac, "Signal"], [p.fg, "Ink"], [p.bg, "Paper"], [p.mu, "Mist"]];
  if (s.mode === "card") {
    return (
      <Stage bg={p.mu} pad={50} style={{ display: "flex", gap: 30, justifyContent: "center", perspective: 900 }}>
        <div style={{ width: 340, aspectRatio: "85/55", borderRadius: 10, background: p.fg, color: p.bg, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)", transform: "rotate(-4deg)" }}><Mark p={p} size={46} /><Logo brand={s.brand} c={p.bg} size={22} /></div>
        <div style={{ width: 340, aspectRatio: "85/55", borderRadius: 10, background: p.bg, color: p.fg, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)", transform: "rotate(3deg) translateY(30px)" }}>
          <div><b style={{ fontSize: 17 }}>{s.person ?? "Alex Morgan"}</b><div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.role ?? "Founder"}</div></div>
          <div style={{ ...mono, fontSize: 10.5, lineHeight: 1.7, opacity: 0.8 }}>hello@{s.domain}<br />+1 000 000 0000<br />{s.domain}</div>
        </div>
      </Stage>
    );
  }
  if (s.mode === "packaging" || s.mode === "label") {
    return (
      <Stage bg={p.mu} pad={40} style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "flex-end" }}>
        {s.mode === "packaging" ? (
          <div style={{ position: "relative", width: 240, height: 300 }}>
            <div style={{ position: "absolute", left: 0, top: 30, width: 170, height: 270, background: p.ac, color: p.bg, padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)" }}><Mark p={p} size={48} inv /><div><div style={{ ...wide, fontWeight: 900, fontSize: 26, lineHeight: 0.95 }}>{s.product}</div><div style={{ ...mono, fontSize: 9.5, marginTop: 6 }}>{s.variant}</div></div></div>
            <div style={{ position: "absolute", left: 170, top: 30, width: 70, height: 270, background: p.fg, transform: "skewY(-20deg)", transformOrigin: "0 0", color: p.bg, ...mono, fontSize: 9, padding: "40px 8px", writingMode: "vertical-rl" }}>{s.brand.toUpperCase()}</div>
          </div>
        ) : null}
        {[0, 1, 2].slice(0, s.mode === "label" ? 3 : 2).map((i) => (
          <div key={i} style={{ width: s.mode === "label" ? 120 : 100, height: s.mode === "label" ? 280 - i * 30 : 200, borderRadius: "40px 40px 14px 14px", background: `linear-gradient(90deg, ${p.fg}, ${p.fg}cc 40%, ${p.fg})`, position: "relative", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)" }}>
            <span style={{ position: "absolute", top: -26, left: "50%", transform: "translateX(-50%)", width: 40, height: 30, background: p.ac, borderRadius: 4 }} />
            <div style={{ position: "absolute", left: 8, right: 8, top: "35%", bottom: "14%", background: i === 1 ? p.ac : p.bg, color: i === 1 ? p.bg : p.fg, borderRadius: 4, padding: 8, display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
              <span style={{ ...mono, fontSize: 7.5, letterSpacing: 1 }}>{s.brand.toUpperCase()}</span>
              <span style={{ ...serif, fontSize: 19, lineHeight: 1 }}>{(s.flavours ?? ["Original", "Citrus", "Smoke"])[i]}</span>
              <span style={{ ...mono, fontSize: 7 }}>{s.size ?? "250 ml"}</span>
            </div>
          </div>))}
      </Stage>
    );
  }
  if (s.mode === "merch") {
    return (
      <Stage bg={p.mu} pad={40} style={{ display: "flex", gap: 40, justifyContent: "center", alignItems: "center" }}>
        <svg viewBox="0 0 200 200" width={300} aria-hidden><path d="M60 20 L40 28 L10 60 L32 84 L46 72 L46 185 L154 185 L154 72 L168 84 L190 60 L160 28 L140 20 Q100 44 60 20Z" fill={p.bg} stroke={p.fg} strokeOpacity=".2" /><g transform="translate(70 70) scale(.6)"><circle cx="50" cy="50" r="46" fill={p.ac} /><path d="M30 66 Q50 18 70 66" stroke={p.bg} strokeWidth="9" fill="none" strokeLinecap="round" /></g><text x="100" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill={p.fg} fontFamily="var(--font-archivo)">{s.slogan ?? s.brand}</text></svg>
        <div style={{ width: 200, height: 230, background: p.fg, borderRadius: "4px 4px 10px 10px", position: "relative", display: "grid", placeItems: "center", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)" }}><span style={{ position: "absolute", top: -50, left: 50, width: 100, height: 70, border: `8px solid ${p.fg}`, borderBottom: 0, borderRadius: "60px 60px 0 0" }} /><div style={{ textAlign: "center", color: p.bg }}><Mark p={p} size={60} /><div style={{ ...wide, fontWeight: 900, fontSize: 18, marginTop: 8 }}>{s.brand}</div></div></div>
        <div style={{ width: 90, height: 120, borderRadius: "6px 6px 30px 30px", background: p.ac, display: "grid", placeItems: "center", boxShadow: "0 30px 40px -20px rgba(0,0,0,.5)" }}><Mark p={p} size={44} inv /></div>
      </Stage>
    );
  }
  // logo / identity / guidelines sheet
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 14 }}>
      <div style={{ background: p.bg, color: p.fg, borderRadius: 16, padding: 34, display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 330 }}>
        <div style={{ ...mono, fontSize: 11, opacity: 0.6 }}>{s.sheetTitle ?? "PRIMARY LOGO"}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}><Mark p={p} size={110} /><div><div style={{ ...wide, fontWeight: 900, fontSize: 52, letterSpacing: -2, lineHeight: 0.9 }}>{s.brand}</div><div style={{ ...serif, fontStyle: "italic", fontSize: 20, opacity: 0.75 }}>{s.tagline}</div></div></div>
        <div style={{ display: "flex", gap: 10 }}>{[p.fg, p.ac, p.mu].map((c, i) => <div key={i} style={{ flex: 1, height: 70, borderRadius: 10, background: c, display: "grid", placeItems: "center" }}><Mark p={{ ...p, ac: i === 1 ? p.bg : p.ac, bg: i === 1 ? p.ac : p.bg }} size={40} inv={i === 0} /></div>)}</div>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        <div style={{ background: "#fff", color: "#111", borderRadius: 16, padding: 18 }}>
          <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 10 }}>COLOUR</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>{palette.map(([c, n]) => <div key={c + n}><div style={{ height: 56, borderRadius: 8, background: c, border: "1px solid #0001" }} /><div style={{ ...mono, fontSize: 9.5, marginTop: 4 }}>{n}<br /><span style={{ opacity: 0.55 }}>{c.toUpperCase()}</span></div></div>)}</div>
        </div>
        <div style={{ background: "#fff", color: "#111", borderRadius: 16, padding: 18 }}>
          <div style={{ ...mono, fontSize: 10.5, opacity: 0.55, marginBottom: 6 }}>TYPE</div>
          <div style={{ ...wide, fontWeight: 900, fontSize: 34, lineHeight: 1 }}>Aa Display</div><div style={{ ...serif, fontSize: 24, fontStyle: "italic" }}>Aa Editorial serif</div><div style={{ ...mono, fontSize: 12, opacity: 0.7 }}>Aa Utility mono 0123</div>
        </div>
        {s.rules && <div style={{ background: "#fff", color: "#111", borderRadius: 16, padding: 18, fontSize: 12.5 }}>{s.rules.map((r: string, i: number) => <div key={r} style={{ padding: "5px 0" }}><b style={{ color: i % 2 ? "#C2342D" : "#1D7A4F" }}>{i % 2 ? "✕ Don't" : "✓ Do"}</b> · {r}</div>)}</div>}
      </div>
    </div>
  );
}

/* ── 14. Print ─────────────────────────────────────────────── */
export function Print({ s }: { s: S }) {
  const { p } = s;
  const sheet = (inv: boolean, seed: number, extra?: ReactNode) => (
    <div style={{ background: inv ? p.ac : p.bg, color: inv ? p.bg : p.fg, padding: 22, display: "flex", flexDirection: "column", gap: 12, height: "100%" }}>
      <Pic p={p} seed={seed} r={4} style={{ height: 130 }} />{extra}<Lines n={4} h={4} gap={6} c={inv ? p.bg : p.fg} o={0.35} />
    </div>
  );
  if (s.mode === "brochure") {
    return (
      <Stage bg={p.mu} pad={44} style={{ perspective: 1200 }}>
        <div style={{ display: "flex", height: 420, transformStyle: "preserve-3d", boxShadow: "0 40px 60px -30px rgba(0,0,0,.5)" }}>
          <div style={{ flex: 1, transform: "rotateY(14deg)", transformOrigin: "right" }}>{sheet(false, 1, <b style={{ ...wide, fontSize: 18 }}>{s.panels?.[0] ?? "What we do"}</b>)}</div>
          <div style={{ flex: 1 }}>{sheet(true, 2, <b style={{ ...wide, fontSize: 18 }}>{s.panels?.[1] ?? "How it works"}</b>)}</div>
          <div style={{ flex: 1, transform: "rotateY(-14deg)", transformOrigin: "left", background: p.fg, color: p.bg, padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}><Logo brand={s.brand} c={p.bg} size={20} /><div style={{ ...wide, fontWeight: 900, fontSize: 34, lineHeight: 0.95 }}>{s.headline}</div><span style={{ ...mono, fontSize: 10, opacity: 0.7 }}>{s.sub}</span></div>
        </div>
      </Stage>
    );
  }
  if (s.mode === "magazine" || s.mode === "catalog") {
    return (
      <Stage bg={p.mu} pad={34}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "#fff", boxShadow: "0 40px 60px -30px rgba(0,0,0,.5)", minHeight: 440 }}>
          {s.mode === "magazine" ? <Pic p={p} seed={2} r={0}><div style={{ position: "absolute", left: 22, bottom: 22, color: "#fff", ...serif, fontSize: 46, lineHeight: 0.95, maxWidth: "80%", textShadow: "0 2px 20px #0006" }}>{s.headline}</div></Pic>
            : <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, color: "#111" }}>{(s.items ?? []).slice(0, 4).map((x: string[], i: number) => <div key={i}><Pic p={p} seed={i} r={4} style={{ aspectRatio: "1" }} /><div style={{ fontSize: 12, fontWeight: 700, marginTop: 6 }}>{x[0]}</div><div style={{ ...mono, fontSize: 10.5, opacity: 0.6 }}>{x[1]}</div></div>)}</div>}
          <div style={{ padding: "30px 30px", color: "#1a1a1a" }}>
            <div style={{ ...mono, fontSize: 10, letterSpacing: 2, color: p.ac }}>{s.kicker}</div>
            <div style={{ ...(s.mode === "magazine" ? serif : wide), fontSize: s.mode === "magazine" ? 30 : 26, fontWeight: s.mode === "magazine" ? 400 : 800, lineHeight: 1.05, margin: "8px 0 14px" }}>{s.mode === "magazine" ? s.sub : s.headline}</div>
            <div style={{ columns: 2, columnGap: 16, ...serif, fontSize: 11.5, lineHeight: 1.6, textAlign: "justify" }}>{s.body}</div>
          </div>
        </div>
      </Stage>
    );
  }
  // flyer / poster
  const poster = s.mode === "poster";
  return (
    <Stage bg={p.mu} pad={34} style={{ display: "flex", gap: 30, justifyContent: "center", alignItems: "center" }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ width: poster ? 300 : 280, aspectRatio: poster ? "2/3" : "1/1.414", background: i ? p.fg : p.ac, color: i ? p.bg : p.fg, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 30px 50px -24px rgba(0,0,0,.55)", transform: `rotate(${i ? 3 : -2}deg)` }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}><Logo brand={s.brand} c={i ? p.bg : p.fg} size={15} /><span style={{ ...mono, fontSize: 9.5 }}>{s.date}</span></div>
          <Pic p={{ ...p, bg: i ? p.ac : p.bg }} seed={i + 1} r={poster ? 200 : 6} style={{ height: poster ? 200 : 150, width: poster ? 200 : undefined, alignSelf: "center" }} />
          <div style={{ ...wide, fontWeight: 900, fontSize: poster ? 40 : 30, lineHeight: 0.92, textTransform: poster ? "uppercase" : undefined }}>{i ? s.headline2 ?? s.headline : s.headline}</div>
          <div style={{ fontSize: 11.5, lineHeight: 1.4 }}>{s.sub}</div>
        </div>))}
    </Stage>
  );
}

/* ── 15. Decks & infographics ──────────────────────────────── */
export function Deck({ s }: { s: S }) {
  const { p } = s;
  if (s.mode === "infographic") {
    return (
      <Stage bg={p.mu} style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: 520, background: p.bg, color: p.fg, borderRadius: 8, padding: 30, boxShadow: "0 30px 50px -24px rgba(0,0,0,.5)" }}>
          <div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.kicker}</div>
          <div style={{ ...wide, fontWeight: 900, fontSize: 32, lineHeight: 0.98, margin: "8px 0 20px" }}>{s.title}</div>
          {(s.steps as string[][]).map(([a, b], i) => (
            <div key={a} style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 14, alignItems: "center", padding: "12px 0", borderTop: `1px solid ${p.fg}20` }}>
              <span style={{ width: 54, height: 54, borderRadius: 99, background: i % 2 ? p.fg : p.ac, color: p.bg, display: "grid", placeItems: "center", ...wide, fontWeight: 900, fontSize: 20 }}>{i + 1}</span>
              <div><b style={{ fontSize: 15 }}>{a}</b><div style={{ fontSize: 12.5, opacity: 0.75, marginTop: 2 }}>{b}</div></div>
            </div>))}
          <div style={{ ...mono, fontSize: 9.5, opacity: 0.5, marginTop: 12 }}>{s.footer ?? "Illustrative sample"}</div>
        </div>
      </Stage>
    );
  }
  const slides: string[][] = s.slides;
  const Slide = ({ x, i, big }: { x: string[]; i: number; big?: boolean }) => (
    <div style={{ aspectRatio: "16/9", background: i % 3 === 1 ? p.ac : i % 3 === 2 ? p.fg : p.bg, color: i % 3 === 1 ? p.bg : i % 3 === 2 ? p.bg : p.fg, borderRadius: big ? 10 : 6, padding: big ? 40 : 10, position: "relative", overflow: "hidden", boxShadow: big ? "0 30px 60px -24px rgba(0,0,0,.5)" : "0 6px 14px -8px rgba(0,0,0,.4)" }}>
      <div style={{ ...mono, fontSize: big ? 12 : 5, opacity: 0.7 }}>{String(i + 1).padStart(2, "0")} — {s.brand}</div>
      <div style={{ ...wide, fontWeight: 900, fontSize: big ? 46 : 9, lineHeight: 0.98, marginTop: big ? 20 : 4, maxWidth: "78%" }}>{x[0]}</div>
      {big && <div style={{ fontSize: 17, opacity: 0.8, marginTop: 14, maxWidth: "60%" }}>{x[1]}</div>}
      {big && s.chart && <svg viewBox="0 0 200 100" style={{ position: "absolute", right: 34, bottom: 30, width: 280 }} aria-hidden>{[30, 45, 40, 62, 75, 92].map((v, k) => <rect key={k} x={k * 32 + 4} y={100 - v} width="22" height={v} rx="3" fill={k === 5 ? p.ac : "currentColor"} opacity={k === 5 ? 1 : 0.3} />)}</svg>}
      {!s.chart && <Pic p={p} seed={i} r={big ? 10 : 3} style={{ position: "absolute", right: big ? 34 : 7, bottom: big ? 30 : 6, width: "34%", aspectRatio: "1" }} />}
    </div>
  );
  return (
    <div style={{ background: "#1c1c1f", padding: 22, borderRadius: 16 }}>
      <Slide x={slides[0]} i={0} big />
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${slides.length - 1},1fr)`, gap: 10, marginTop: 14 }}>{slides.slice(1).map((x, i) => <div key={i}><Slide x={x} i={i + 1} /><div style={{ ...mono, fontSize: 9.5, color: "#aaa", marginTop: 4 }}>{x[1]}</div></div>)}</div>
    </div>
  );
}

/* ── 16. SEO / site audit ──────────────────────────────────── */
export function Audit({ s }: { s: S }) {
  const { p } = s;
  const sev: Record<string, string> = { High: "#E5484D", Med: "#F5A524", Low: "#5B8DEF", Fixed: "#30A46C" };
  return (
    <div style={{ background: "#fff", color: "#1a1a1a", borderRadius: 16, padding: 26, boxShadow: "0 24px 50px -24px rgba(0,0,0,.35)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><div><div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.kicker ?? "SITE AUDIT"}</div><div style={{ ...wide, fontWeight: 800, fontSize: 24 }}>{s.title}</div></div><span style={{ ...mono, fontSize: 10.5, opacity: 0.55 }}>{s.url} · sample report</span></div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.scores.length},1fr)`, gap: 12, margin: "20px 0" }}>
        {(s.scores as [string, number][]).map(([l, v]) => {
          const c = v >= 90 ? "#30A46C" : v >= 60 ? "#F5A524" : "#E5484D";
          return <div key={l} style={{ textAlign: "center", padding: 12, borderRadius: 12, background: "#F7F7F5" }}><svg viewBox="0 0 36 36" style={{ width: 66 }}><circle cx="18" cy="18" r="15.9" fill="none" stroke="#0001" strokeWidth="3" /><circle cx="18" cy="18" r="15.9" fill="none" stroke={c} strokeWidth="3" strokeDasharray={`${v} 100`} transform="rotate(-90 18 18)" strokeLinecap="round" /><text x="18" y="21.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={c}>{v}</text></svg><div style={{ fontSize: 12, fontWeight: 600 }}>{l}</div></div>;
        })}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
        <thead><tr style={{ ...mono, fontSize: 10, textAlign: "left", opacity: 0.55 }}><th style={{ padding: 6 }}>PRIORITY</th><th>FINDING</th><th>FIX</th></tr></thead>
        <tbody>{(s.issues as string[][]).map(([lv, f, fix]) => <tr key={f} style={{ borderTop: "1px solid #0001" }}><td style={{ padding: "9px 6px" }}><Chip bg={sev[lv] + "22"} fg={sev[lv]}>{lv}</Chip></td><td style={{ padding: "9px 6px", fontWeight: 600 }}>{f}</td><td style={{ padding: "9px 6px", opacity: 0.75 }}>{fix}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

/* ── 17. Spreadsheet / data table ──────────────────────────── */
export function Sheet({ s }: { s: S }) {
  const cols: string[] = s.columns;
  return (
    <div style={{ background: "#fff", color: "#1a1a1a", borderRadius: 12, overflow: "hidden", boxShadow: "0 24px 50px -24px rgba(0,0,0,.35)" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "10px 14px", background: "#F3F3F1", fontSize: 12.5 }}><b>{s.title}</b><span style={{ ...mono, fontSize: 10.5, opacity: 0.55 }}>{s.meta ?? "Sample data"}</span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>{(s.tabs ?? ["Sheet 1"]).map((t: string, i: number) => <Chip key={t} bg={i ? "#fff" : s.p.ac} fg={i ? "#333" : "#fff"}>{t}</Chip>)}</span></div>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead><tr>{["", ...cols].map((c, i) => <th key={i} style={{ background: "#F8F8F6", border: "1px solid #e6e6e3", padding: "7px 8px", textAlign: "left", fontWeight: 700, width: i ? undefined : 30, color: i ? "#1a1a1a" : "#999", ...(i ? {} : mono) }}>{c}</th>)}</tr></thead>
        <tbody>{(s.rows as string[][]).map((r, i) => (
          <tr key={i}>{[String(i + 1), ...r].map((c, j) => {
            const tag = typeof c === "string" && c.startsWith("#") ? c.slice(1) : null;
            return <td key={j} style={{ border: "1px solid #eeeeeb", padding: "7px 8px", color: j ? "#1a1a1a" : "#999", ...(j ? {} : mono), whiteSpace: "nowrap" }}>{tag ? <Chip bg={s.p.ac + "22"} fg={s.p.ac}>{tag}</Chip> : c}</td>;
          })}</tr>))}</tbody>
      </table>
    </div>
  );
}

/* ── 18. Dashboard ─────────────────────────────────────────── */
export function Dashboard({ s }: { s: S }) {
  const { p } = s;
  const series: number[] = s.series ?? [22, 28, 25, 34, 38, 36, 45, 52, 49, 58, 64, 71];
  const max = Math.max(...series);
  const pts = series.map((v, i) => `${(i / (series.length - 1)) * 600},${180 - (v / max) * 160}`).join(" ");
  return (
    <div style={{ background: "#0F1115", color: "#E6E8EE", borderRadius: 16, padding: 22, fontFamily: "var(--font-archivo), system-ui" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}><b style={{ fontSize: 16 }}>{s.title}</b><span style={{ ...mono, fontSize: 10.5, opacity: 0.55 }}>{s.range ?? "Last 90 days"} · sample data</span></div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.kpis.length},1fr)`, gap: 10 }}>
        {(s.kpis as string[][]).map(([l, v, d]) => <div key={l} style={{ background: "#171A21", borderRadius: 12, padding: 14 }}><div style={{ fontSize: 11.5, opacity: 0.6 }}>{l}</div><div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{v}</div>{d && <div style={{ ...mono, fontSize: 10.5, color: d.startsWith("-") ? "#E5484D" : "#30A46C" }}>{d}</div>}</div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10, marginTop: 10 }}>
        <div style={{ background: "#171A21", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, opacity: 0.6, marginBottom: 6 }}>{s.chartTitle ?? "Trend"}</div>
          <svg viewBox="0 0 600 190" style={{ width: "100%" }} aria-hidden>
            {[0, 1, 2, 3].map((k) => <line key={k} x1="0" x2="600" y1={20 + k * 53} y2={20 + k * 53} stroke="#ffffff12" />)}
            <polygon points={`0,190 ${pts} 600,190`} fill={p.ac} opacity="0.18" /><polyline points={pts} fill="none" stroke={p.ac} strokeWidth="3" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ background: "#171A21", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, opacity: 0.6, marginBottom: 10 }}>{s.barsTitle ?? "By channel"}</div>
          {(s.bars as [string, number][]).map(([l, v]) => <div key={l} style={{ marginBottom: 9 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}><span>{l}</span><span style={{ opacity: 0.6 }}>{v}%</span></div><div style={{ height: 6, background: "#ffffff12", borderRadius: 9, marginTop: 4 }}><div style={{ width: `${v}%`, height: 6, background: p.ac, borderRadius: 9 }} /></div></div>)}
        </div>
      </div>
    </div>
  );
}

/* ── 19. Marketplace listing ───────────────────────────────── */
export function Listing({ s }: { s: S }) {
  const { p } = s;
  return (
    <Browser url={s.url} badge={s.platform}>
      <div style={{ background: "#fff", color: "#222", padding: "18px 28px 28px", fontFamily: "var(--font-archivo), system-ui" }}>
        <div style={{ ...wide, fontSize: 24, fontWeight: 800, lineHeight: 1.1 }}>{s.title}</div>
        <div style={{ fontSize: 12.5, opacity: 0.65, margin: "4px 0 14px" }}>{s.meta}</div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "110px 110px", gap: 6, borderRadius: 14, overflow: "hidden" }}>
          <Pic p={p} seed={0} r={0} style={{ gridRow: "span 2" }} label={s.photoNote} />{[1, 2, 3, 4].map((i) => <Pic key={i} p={p} seed={i} r={0} />)}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 30, marginTop: 20 }}>
          <div>
            {(s.highlights as string[][]).map(([a, b]) => <div key={a} style={{ display: "flex", gap: 12, padding: "9px 0" }}><span style={{ fontSize: 18 }}>◈</span><div><b style={{ fontSize: 13.5 }}>{a}</b><div style={{ fontSize: 12.5, opacity: 0.65 }}>{b}</div></div></div>)}
            <p style={{ fontSize: 13.5, lineHeight: 1.6, borderTop: "1px solid #eee", paddingTop: 12, marginTop: 6 }}>{s.desc}</p>
            {s.bullets && <ul style={{ fontSize: 13, lineHeight: 1.7, paddingLeft: 18, margin: 0 }}>{s.bullets.map((b: string) => <li key={b}>{b}</li>)}</ul>}
          </div>
          <div style={{ border: "1px solid #ddd", borderRadius: 14, padding: 16, boxShadow: "0 10px 30px -14px rgba(0,0,0,.25)", alignSelf: "start" }}>
            <div style={{ fontSize: 18 }}><b>{s.price}</b> <span style={{ fontSize: 13, opacity: 0.65 }}>{s.per ?? "night"}</span></div>
            <div style={{ border: "1px solid #ccc", borderRadius: 10, margin: "12px 0", fontSize: 11.5 }}>{(s.fields ?? ["Dates", "Guests"]).map((f: string, i: number) => <div key={f} style={{ padding: 9, borderTop: i ? "1px solid #ccc" : undefined }}><b style={{ ...mono, fontSize: 9 }}>{f.toUpperCase()}</b><div style={{ opacity: 0.6 }}>Select</div></div>)}</div>
            <div style={{ textAlign: "center", padding: "11px 0", borderRadius: 10, background: p.ac, color: "#fff", fontWeight: 700 }}>{s.cta ?? "Reserve"}</div>
            <div style={{ fontSize: 11.5, textAlign: "center", opacity: 0.6, marginTop: 8 }}>{s.note ?? "You won't be charged yet"}</div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

/* ── 20. Calendar & inbox ──────────────────────────────────── */
export function Calendar({ s }: { s: S }) {
  const { p } = s;
  if (s.mode === "inbox") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "170px 1fr", background: "#fff", color: "#1a1a1a", borderRadius: 14, overflow: "hidden", boxShadow: "0 24px 50px -24px rgba(0,0,0,.35)", fontSize: 12.5 }}>
        <div style={{ background: "#F5F5F2", padding: 14 }}>{(s.folders as string[][]).map(([f, n], i) => <div key={f} style={{ display: "flex", justifyContent: "space-between", padding: "7px 10px", borderRadius: 8, background: i ? undefined : p.ac + "25", fontWeight: i ? 400 : 700 }}><span>{f}</span><span style={{ opacity: 0.6 }}>{n}</span></div>)}</div>
        <div>{(s.mails as string[][]).map(([from, subj, tag, state], i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "150px 1fr auto auto", gap: 12, alignItems: "center", padding: "11px 14px", borderBottom: "1px solid #f0f0ee", fontWeight: state === "unread" ? 700 : 400 }}>
            <span>{from}</span><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{subj}</span>{tag ? <Chip bg={p.ac + "22"} fg={p.ac}>{tag}</Chip> : <span />}<span style={{ ...mono, fontSize: 10, opacity: 0.6 }}>{state === "replied" ? "↩ replied" : state === "draft" ? "✎ draft ready" : state === "unread" ? "new" : "✓"}</span>
          </div>))}</div>
      </div>
    );
  }
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div style={{ background: "#fff", color: "#1a1a1a", borderRadius: 14, padding: 16, boxShadow: "0 24px 50px -24px rgba(0,0,0,.35)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}><b>{s.title}</b><span style={{ ...mono, fontSize: 10.5, opacity: 0.55 }}>{s.meta ?? "Week view · sample"}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "44px repeat(5,1fr)", fontSize: 11 }}>
        <span />{days.map((d) => <div key={d} style={{ ...mono, padding: 6, borderBottom: "1px solid #eee", textAlign: "center" }}>{d}</div>)}
        {[9, 10, 11, 12, 13, 14, 15, 16].map((h) => (
          <div key={h} style={{ display: "contents" }}>
            <div style={{ ...mono, fontSize: 10, opacity: 0.5, paddingTop: 2, height: 42 }}>{h}:00</div>
            {days.map((d, di) => {
              const ev = (s.events as [number, number, string, number?][]).find(([dd, hh]) => dd === di && hh === h);
              return <div key={d} style={{ borderLeft: "1px solid #f0f0ee", borderTop: "1px solid #f6f6f4", position: "relative" }}>{ev && <div style={{ position: "absolute", inset: "2px 3px", height: (ev[3] ?? 1) * 42 - 4, zIndex: 1, borderRadius: 6, padding: "4px 6px", background: [p.ac, "#5B8DEF", "#30A46C", "#F5A524"][(di + h) % 4] + "26", borderLeft: `3px solid ${[p.ac, "#5B8DEF", "#30A46C", "#F5A524"][(di + h) % 4]}`, fontWeight: 600, lineHeight: 1.25 }}>{ev[2]}</div>}</div>;
            })}
          </div>))}
      </div>
    </div>
  );
}

/* ── 21. Kanban board ──────────────────────────────────────── */
export function Board({ s }: { s: S }) {
  const { p } = s;
  return (
    <div style={{ background: "#F1F0EC", borderRadius: 16, padding: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, color: "#1a1a1a" }}><b>{s.title}</b><span style={{ ...mono, fontSize: 10.5, opacity: 0.55 }}>{s.meta ?? "Sample board"}</span></div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.columns.length},1fr)`, gap: 12 }}>
        {(s.columns as [string, string[]][]).map(([c, cards], ci) => (
          <div key={c} style={{ background: "#E7E5DF", borderRadius: 12, padding: 10 }}>
            <div style={{ ...mono, fontSize: 10.5, color: "#555", marginBottom: 8 }}>{c.toUpperCase()} · {cards.length}</div>
            {cards.map((t, i) => (
              <div key={t} style={{ background: "#fff", color: "#1a1a1a", borderRadius: 9, padding: 10, marginBottom: 8, fontSize: 12.5, boxShadow: "0 2px 4px #0000000d" }}>
                <span style={{ display: "inline-block", width: 30, height: 4, borderRadius: 9, background: [p.ac, "#5B8DEF", "#30A46C", "#F5A524"][(ci + i) % 4], marginBottom: 6 }} />
                <div style={{ fontWeight: 600, lineHeight: 1.3 }}>{t}</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, ...mono, fontSize: 9.5, opacity: 0.55 }}><span>{["Due Fri", "2 files", "Checklist 3/5", "Due Mon"][(ci + i) % 4]}</span><span style={{ width: 18, height: 18, borderRadius: 99, background: p.mu, display: "inline-block" }} /></div>
              </div>))}
          </div>))}
      </div>
    </div>
  );
}

/* ── 22. Audio / podcast ───────────────────────────────────── */
export function Audio({ s }: { s: S }) {
  const { p } = s;
  const bars = Array.from({ length: 140 }, (_, i) => 12 + Math.abs(Math.sin(i * 0.7) * 38 + Math.sin(i * 0.13) * 22));
  return (
    <div style={{ background: "#121316", color: "#eee", borderRadius: 16, padding: 22 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 18 }}>
        <Pic p={p} seed={1} r={10} style={{ width: 78, height: 78, flex: "none" }} />
        <div><div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.kicker}</div><div style={{ ...wide, fontWeight: 800, fontSize: 22 }}>{s.title}</div><div style={{ fontSize: 12.5, opacity: 0.6 }}>{s.meta}</div></div>
      </div>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 2, height: 90 }}>
        {bars.map((h, i) => <i key={i} style={{ flex: 1, height: h, borderRadius: 2, background: (s.marks as number[][]).some(([a, b]) => i >= a && i <= b) ? p.ac : "#ffffff40" }} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${s.clips.length},1fr)`, gap: 10, marginTop: 16 }}>
        {(s.clips as string[][]).map(([t, d], i) => <div key={t} style={{ background: "#1c1d22", borderRadius: 10, padding: 12, fontSize: 12.5 }}><div style={{ ...mono, fontSize: 10, color: p.ac }}>{s.clipLabel ?? "CLIP"} {i + 1} · {d}</div><div style={{ marginTop: 5, lineHeight: 1.4 }}>{t}</div></div>)}
      </div>
    </div>
  );
}

/* ── 23. Itinerary ─────────────────────────────────────────── */
export function Itinerary({ s }: { s: S }) {
  const { p } = s;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 0, background: p.bg, color: p.fg, borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 50px -24px rgba(0,0,0,.35)" }}>
      <div style={{ position: "relative", background: p.mu, minHeight: 420 }}>
        <svg viewBox="0 0 300 420" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden>
          <path d="M0 300 Q80 260 120 300 T 300 260 V420 H0Z" fill={p.fg} opacity=".08" /><path d="M40 0 Q90 120 60 220 T 120 420" stroke={p.fg} strokeOpacity=".15" strokeWidth="14" fill="none" />
          <path d="M70 60 C 160 90, 90 170, 190 200 S 150 330, 230 360" stroke={p.ac} strokeWidth="3" strokeDasharray="6 6" fill="none" />
          {[[70, 60], [190, 200], [230, 360]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="11" fill={p.ac} /><text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={p.bg}>{i + 1}</text></g>)}
        </svg>
      </div>
      <div style={{ padding: 28 }}>
        <div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.kicker}</div>
        <div style={{ ...serif, fontSize: 34, lineHeight: 1, margin: "6px 0 18px" }}>{s.title}</div>
        {(s.days as [string, string, string][]).map(([d, t, b]) => <div key={d} style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 12, padding: "11px 0", borderTop: `1px solid ${p.fg}20` }}><span style={{ ...mono, fontSize: 11, color: p.ac }}>{d}</span><div><b style={{ fontSize: 14 }}>{t}</b><div style={{ fontSize: 12.5, opacity: 0.72, marginTop: 2, lineHeight: 1.45 }}>{b}</div></div></div>)}
      </div>
    </div>
  );
}

/* ── 24. Generated imagery ─────────────────────────────────── */
export function Images({ s }: { s: S }) {
  const { p } = s;
  const tiles: string[] = s.tiles;
  return (
    <div style={{ background: "#141417", color: "#eee", borderRadius: 16, padding: 18 }}>
      <div style={{ display: "flex", gap: 10, alignItems: "center", background: "#1f1f24", borderRadius: 12, padding: "10px 14px", ...mono, fontSize: 11.5 }}><span style={{ color: p.ac }}>{s.promptLabel ?? "PROMPT"}</span><span style={{ opacity: 0.85, flex: 1 }}>{s.prompt}</span><Chip bg={p.ac} fg="#fff">{s.ratio ?? "4:5"}</Chip></div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(tiles.length, 4)},1fr)`, gap: 10, marginTop: 12 }}>
        {tiles.map((t, i) => (
          <div key={t}>
            <Pic p={{ ...p, bg: [p.bg, p.mu, p.ac, p.fg][i % 4], mu: [p.ac, p.fg, p.mu, p.ac][i % 4] }} seed={i + (s.seed ?? 0)} r={10} style={{ aspectRatio: s.ratio === "16:9" ? "16/9" : s.ratio === "1:1" ? "1" : "4/5" }}>
              {s.subject === "person" && <svg viewBox="0 0 100 125" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden><circle cx="50" cy="46" r="17" fill={p.fg} opacity=".75" /><path d="M18 125 Q20 74 50 72 Q80 74 82 125Z" fill={p.fg} opacity=".75" /></svg>}
              {s.subject === "product" && <svg viewBox="0 0 100 125" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden><ellipse cx="50" cy="104" rx="26" ry="5" fill="#000" opacity=".25" /><rect x="36" y="38" width="28" height="64" rx="6" fill={p.fg} /><rect x="42" y="28" width="16" height="12" rx="2" fill={p.ac} /><rect x="39" y="58" width="22" height="22" rx="2" fill={p.bg} opacity=".9" /></svg>}
            </Pic>
            <div style={{ ...mono, fontSize: 10, opacity: 0.65, marginTop: 6 }}>{t}</div>
          </div>))}
      </div>
    </div>
  );
}

/* ── 25. Funnel / strategy map ─────────────────────────────── */
export function Funnel({ s }: { s: S }) {
  const { p } = s;
  const st: string[][] = s.stages;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26, background: p.bg, color: p.fg, borderRadius: 16, padding: 28, alignItems: "center" }}>
      <div style={{ display: "grid", gap: 6, justifyItems: "center" }}>
        {st.map(([n, , v], i) => <div key={n} style={{ width: `${100 - i * (60 / st.length)}%`, padding: "14px 0", textAlign: "center", background: i % 2 ? p.fg : p.ac, color: p.bg, clipPath: "polygon(0 0, 100% 0, 96% 100%, 4% 100%)", fontWeight: 700, fontSize: 14 }}>{n}{v && <span style={{ ...mono, fontSize: 10.5, opacity: 0.8 }}> · {v}</span>}</div>)}
      </div>
      <div>
        <div style={{ ...mono, fontSize: 10.5, color: p.ac }}>{s.kicker}</div>
        <div style={{ ...wide, fontWeight: 800, fontSize: 24, lineHeight: 1.05, margin: "6px 0 14px" }}>{s.title}</div>
        {st.map(([n, d]) => <div key={n} style={{ fontSize: 13, padding: "8px 0", borderTop: `1px solid ${p.fg}20` }}><b>{n}</b> — <span style={{ opacity: 0.75 }}>{d}</span></div>)}
        <div style={{ ...mono, fontSize: 9.5, opacity: 0.5, marginTop: 10 }}>Rates shown are illustrative targets, not results.</div>
      </div>
    </div>
  );
}
