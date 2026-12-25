import type { ProjectArt as Art } from "@/lib/types";

/**
 * Art-directed, code-rendered project compositions. Each concept project gets a
 * bespoke "key visual" built from its palette and copy. Scales with its container
 * via container-query units, so the same art works as a thumbnail or a hero.
 * When real screenshots exist (project.images), pages show those instead.
 */
const cq = (n: number) => `${n}cqw`;

function Bar({ w, o = 0.25, h = 0.9, c }: { w: number; o?: number; h?: number; c?: string }) {
  return <div style={{ width: `${w}%`, height: cq(h), background: c ?? "currentColor", opacity: c ? 1 : o, borderRadius: cq(0.4) }} />;
}

function Browser({ a, children, className = "", style }: { a: Art; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,.55)] ${className}`} style={{ background: a.bg, borderRadius: cq(1.2), border: `1px solid color-mix(in oklab, ${a.fg} 14%, transparent)`, ...style }}>
      <div className="flex items-center" style={{ gap: cq(0.6), padding: `${cq(1)} ${cq(1.4)}`, borderBottom: `1px solid color-mix(in oklab, ${a.fg} 12%, transparent)` }}>
        {[a.accent, a.muted, a.muted].map((c, i) => <span key={i} style={{ width: cq(0.9), height: cq(0.9), borderRadius: 99, background: c }} />)}
        <span className="ml-auto mr-auto" style={{ width: "40%", height: cq(1.4), borderRadius: 99, background: a.muted, opacity: 0.5 }} />
      </div>
      {children}
    </div>
  );
}

function Phone({ a, children, className = "", style }: { a: Art; children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,.6)] ${className}`} style={{ aspectRatio: "9/19", borderRadius: cq(3), border: `${cq(0.6)} solid #0a0a0a`, background: a.bg, ...style }}>
      {children}
    </div>
  );
}

export default function ProjectArt({ art: a, className = "" }: { art: Art; className?: string }) {
  const base: React.CSSProperties = { background: a.bg, color: a.fg, containerType: "inline-size" };
  let inner: React.ReactNode;

  switch (a.kind) {
    case "browser":
      inner = (
        <>
          <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden>
            {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${10 + i * 6} Q 30 ${4 + i * 6} 55 ${12 + i * 6} T 100 ${8 + i * 6}`} stroke={a.muted} strokeWidth={0.2} fill="none" />)}
          </svg>
          <Browser a={a} className="left-[7%] top-[12%] w-[72%]" style={{ height: "80%" }}>
            <div className="flex items-center justify-between" style={{ padding: `${cq(1.6)} ${cq(2.4)}` }}>
              <span style={{ fontWeight: 800, fontSize: cq(1.6), letterSpacing: "-0.03em" }}>{a.headline.split(" ")[0].replace(/[.,]/g, "")}<span style={{ color: a.accent }}>.</span></span>
              <div className="flex" style={{ gap: cq(1.6) }}>{["Trips", "Journal", "About"].map((t) => <span key={t} style={{ fontSize: cq(0.95), opacity: 0.6 }}>{t}</span>)}</div>
            </div>
            <div className="grid grid-cols-5" style={{ gap: cq(2), padding: `${cq(2)} ${cq(2.4)}` }}>
              <div className="col-span-3 flex flex-col" style={{ gap: cq(1.2) }}>
                <span className="serif" style={{ fontSize: cq(4.4), lineHeight: 0.95 }}>{a.headline}</span>
                <span style={{ fontSize: cq(1.1), opacity: 0.65 }}>{a.sub}</span>
                <span className="w-fit" style={{ background: a.accent, color: a.bg, fontSize: cq(1), padding: `${cq(0.8)} ${cq(1.6)}`, borderRadius: 99, fontWeight: 700, marginTop: cq(1) }}>Plan your journey</span>
              </div>
              <div className="col-span-2 relative overflow-hidden" style={{ borderRadius: cq(1), background: `linear-gradient(160deg, ${a.accent}, ${a.muted})`, aspectRatio: "3/4" }}>
                <svg viewBox="0 0 30 40" className="absolute inset-0 h-full w-full" aria-hidden>
                  <path d="M0 30 L8 20 L13 25 L20 14 L30 26 L30 40 L0 40 Z" fill={a.bg} opacity={0.55} />
                  <circle cx={22} cy={8} r={3} fill={a.fg} opacity={0.8} />
                </svg>
              </div>
            </div>
            <div className="grid grid-cols-3" style={{ gap: cq(1.2), padding: `0 ${cq(2.4)}` }}>
              {[0, 1, 2].map((i) => <div key={i} style={{ height: cq(6), borderRadius: cq(0.6), background: a.muted, opacity: 0.6 - i * 0.12 }} />)}
            </div>
          </Browser>
          <Phone a={a} className="right-[6%] top-[26%] w-[19%]">
            <div style={{ padding: cq(1.2) }} className="flex h-full flex-col" >
              <span style={{ fontWeight: 800, fontSize: cq(1.1) }}>{a.headline.split(" ")[0].replace(/[.,]/g, "")}<span style={{ color: a.accent }}>.</span></span>
              <span className="serif" style={{ fontSize: cq(2.1), lineHeight: 1, marginTop: cq(2) }}>{a.headline}</span>
              <div style={{ marginTop: "auto", height: "40%", borderRadius: cq(0.8), background: `linear-gradient(160deg, ${a.accent}, ${a.muted})` }} />
              <span style={{ marginTop: cq(1), background: a.accent, height: cq(2.6), borderRadius: 99 }} />
            </div>
          </Phone>
        </>
      );
      break;

    case "store":
      inner = (
        <>
          <Browser a={a} className="left-[6%] top-[10%] w-[88%]" style={{ height: "84%" }}>
            <div className="flex items-center justify-between" style={{ padding: `${cq(1.4)} ${cq(2.4)}`, fontSize: cq(0.95) }}>
              <span style={{ opacity: 0.6 }}>Shop · Rituals · Ingredients</span>
              <span className="serif" style={{ fontSize: cq(2.2) }}>Maré</span>
              <span style={{ opacity: 0.6 }}>Bag (2)</span>
            </div>
            <div className="flex items-end justify-between" style={{ padding: `${cq(2)} ${cq(2.4)}` }}>
              <span className="serif" style={{ fontSize: cq(5.6), lineHeight: 0.9 }}>{a.headline}</span>
              <span style={{ fontSize: cq(1.1), opacity: 0.6, maxWidth: "30%" }}>{a.sub}</span>
            </div>
            <div className="grid grid-cols-4" style={{ gap: cq(1.4), padding: `0 ${cq(2.4)}` }}>
              {["Cleanse", "Tone", "Serum", "Seal"].map((n, i) => (
                <div key={n} className="flex flex-col" style={{ gap: cq(0.8) }}>
                  <div className="relative grid place-items-center" style={{ aspectRatio: "4/5", borderRadius: cq(0.8), background: i === 2 ? a.accent : a.muted }}>
                    <div style={{ width: "26%", height: "58%", borderRadius: `${cq(1.2)} ${cq(1.2)} ${cq(0.6)} ${cq(0.6)}`, background: i === 2 ? a.bg : a.fg, opacity: i === 2 ? 0.95 : 0.85 }} />
                    <div className="absolute" style={{ top: "18%", width: "12%", height: "8%", background: i === 2 ? a.fg : a.accent, borderRadius: cq(0.3) }} />
                  </div>
                  <span style={{ fontSize: cq(1.05), fontWeight: 600 }}>No.{i + 1} {n}</span>
                  <Bar w={60} h={0.6} />
                </div>
              ))}
            </div>
          </Browser>
          <div className="absolute right-[3%] top-[6%] flex items-center shadow-xl" style={{ gap: cq(0.8), background: a.fg, color: a.bg, padding: `${cq(1)} ${cq(1.6)}`, borderRadius: 99, fontSize: cq(1.05), fontWeight: 600 }}>
            <span style={{ width: cq(0.8), height: cq(0.8), borderRadius: 99, background: a.accent }} /> Build your AM ritual
          </div>
        </>
      );
      break;

    case "listing":
      inner = (
        <div className="absolute inset-[8%] grid grid-cols-2" style={{ gap: cq(3) }}>
          {(["Before", "After"] as const).map((label, idx) => (
            <div key={label} className="flex flex-col overflow-hidden shadow-2xl" style={{ background: "#fff", color: "#222", borderRadius: cq(1.4), opacity: idx === 0 ? 0.72 : 1, transform: idx === 0 ? "scale(.94)" : "none" }}>
              <div className="relative" style={{ aspectRatio: "4/3", background: idx === 0 ? "#bdb6aa" : `linear-gradient(180deg, #f7d9a8, ${a.accent})` }}>
                {idx === 1 && (
                  <svg viewBox="0 0 40 30" className="absolute inset-0 h-full w-full" aria-hidden>
                    <rect x={6} y={6} width={12} height={16} fill="#fff" opacity={0.5} /><rect x={22} y={6} width={12} height={16} fill="#fff" opacity={0.5} />
                    <rect x={0} y={24} width={40} height={6} fill="#5b3a29" opacity={0.6} /><circle cx={30} cy={4} r={2} fill="#fff" />
                  </svg>
                )}
                <span className="mono absolute left-[4%] top-[6%]" style={{ fontSize: cq(0.9), background: idx === 0 ? "#fff" : a.fg, color: idx === 0 ? "#222" : a.bg, padding: `${cq(0.4)} ${cq(0.8)}`, borderRadius: 99 }}>{label}</span>
              </div>
              <div className="flex flex-col" style={{ padding: cq(1.6), gap: cq(0.8) }}>
                <span style={{ fontSize: cq(idx ? 1.8 : 1.5), fontWeight: 700, lineHeight: 1.1 }}>{idx === 0 ? "Nice apartment in city center, great location!!" : a.headline}</span>
                <span style={{ fontSize: cq(1), opacity: 0.6 }}>{idx === 0 ? "Apartment · guests" : a.sub}</span>
                {idx === 1 && <div className="flex flex-wrap" style={{ gap: cq(0.6), marginTop: cq(0.6) }}>{["Workspace", "Balcony", "Self check-in"].map((t) => <span key={t} style={{ fontSize: cq(0.85), border: "1px solid #ddd", padding: `${cq(0.3)} ${cq(0.8)}`, borderRadius: 99 }}>{t}</span>)}</div>}
              </div>
            </div>
          ))}
        </div>
      );
      break;

    case "phone":
      inner = (
        <>
          {[-1, 1].map((s) => (
            <Phone key={s} a={a} className="top-[16%] w-[21%]" style={{ left: s < 0 ? "16%" : "63%", transform: `rotate(${s * 8}deg)`, opacity: 0.55, background: a.muted }}>
              <div className="flex h-full flex-col justify-end" style={{ padding: cq(1.2) }}>
                <span style={{ fontSize: cq(1.2), fontWeight: 800, background: "#fff", color: "#111", padding: cq(0.5), lineHeight: 1.1 }}>{s < 0 ? "Wait — you're still skipping this?" : "Watch what happens at 0:07"}</span>
              </div>
            </Phone>
          ))}
          <Phone a={a} className="left-1/2 top-[8%] w-[27%] -translate-x-1/2">
            <div className="relative h-full" style={{ background: `radial-gradient(120% 70% at 50% 30%, ${a.muted}, ${a.bg})` }}>
              <svg viewBox="0 0 40 80" className="absolute inset-0 h-full w-full" aria-hidden>
                <circle cx={20} cy={30} r={8} fill="#d9a184" /><path d="M4 80 Q 6 46 20 44 Q 34 46 36 80 Z" fill={a.accent} opacity={0.9} />
              </svg>
              <div className="absolute inset-x-0 top-0 flex items-center justify-between" style={{ padding: cq(1.2), fontSize: cq(0.85) }}>
                <span className="mono flex items-center" style={{ gap: cq(0.4) }}><span className="anim-blink" style={{ width: cq(0.7), height: cq(0.7), borderRadius: 99, background: "#ff3b30" }} />0:07</span>
                <span className="mono" style={{ background: "rgba(0,0,0,.5)", padding: `${cq(0.2)} ${cq(0.6)}`, borderRadius: 99 }}>AI-generated</span>
              </div>
              <div className="absolute inset-x-[8%] bottom-[16%] text-center">
                <span style={{ fontSize: cq(1.9), fontWeight: 900, lineHeight: 1.05, background: "#fff", color: "#111", padding: `${cq(0.2)} ${cq(0.6)}`, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{a.headline}</span>
              </div>
              <div className="absolute inset-x-[6%] bottom-[5%]" style={{ height: cq(0.4), background: "rgba(255,255,255,.3)", borderRadius: 99 }}><div style={{ width: "32%", height: "100%", background: "#fff", borderRadius: 99 }} /></div>
            </div>
          </Phone>
          <span className="mono absolute bottom-[5%] left-[5%]" style={{ fontSize: cq(1), opacity: 0.6 }}>{a.sub}</span>
          <span className="mono absolute bottom-[5%] right-[5%]" style={{ fontSize: cq(1), color: a.accent }}>Hooks A · B · C</span>
        </>
      );
      break;

    case "channel":
      inner = (
        <div className="absolute inset-[7%] flex flex-col" style={{ gap: cq(2) }}>
          <div className="flex items-center" style={{ gap: cq(1.6) }}>
            <div className="grid place-items-center" style={{ width: cq(6), height: cq(6), borderRadius: 99, background: `radial-gradient(circle at 35% 35%, ${a.accent}, ${a.muted})` }}><div style={{ width: "40%", height: "40%", borderRadius: 99, border: `${cq(0.3)} solid ${a.fg}` }} /></div>
            <div><div className="display" style={{ fontSize: cq(3.4) }}>{a.headline}</div><div style={{ fontSize: cq(1.1), opacity: 0.6 }}>{a.sub}</div></div>
            <span className="ml-auto" style={{ background: a.fg, color: a.bg, fontSize: cq(1), padding: `${cq(0.8)} ${cq(1.6)}`, borderRadius: 99, fontWeight: 700 }}>Subscribe</span>
          </div>
          <div className="grid flex-1 grid-cols-3" style={{ gap: cq(1.4) }}>
            {[["Why Mars lost", "its air"], ["The loneliest", "probe"], ["A day on", "Venus"], ["Light takes", "8 minutes"], ["Rings, but", "smaller"], ["The edge of", "the map"]].map(([t1, t2], i) => (
              <div key={i} className="flex flex-col" style={{ gap: cq(0.6) }}>
                <div className="relative overflow-hidden" style={{ aspectRatio: "16/9", borderRadius: cq(0.8), background: i % 2 ? "#0b0e24" : "#140a1f", borderLeft: `${cq(0.6)} solid ${a.accent}` }}>
                  <div className="absolute" style={{ right: "-10%", top: "10%", width: "60%", aspectRatio: "1", borderRadius: 99, background: `radial-gradient(circle at 30% 30%, ${["#e2774a", "#c9c9d6", "#e8c46a", "#fff2c0", "#d6b38a", "#6a8bff"][i]}, #000)` }} />
                  <span className="absolute left-[6%] top-[12%] display" style={{ fontSize: cq(1.6), lineHeight: 0.95, textTransform: "uppercase", maxWidth: "60%" }}>{t1}<br /><span style={{ color: a.accent }}>{t2}</span></span>
                  <span className="mono absolute bottom-[6%] right-[4%]" style={{ fontSize: cq(0.75), background: "rgba(0,0,0,.75)", padding: `0 ${cq(0.4)}` }}>{["12:04", "9:47", "14:20", "8:02", "11:31", "16:09"][i]}</span>
                </div>
                <Bar w={85} h={0.7} o={0.4} /><Bar w={50} h={0.6} o={0.2} />
              </div>
            ))}
          </div>
        </div>
      );
      break;

    case "email":
      inner = (
        <>
          <div className="absolute left-1/2 top-[7%] w-[46%] -translate-x-1/2 overflow-hidden shadow-2xl" style={{ background: "#fffaf2", color: a.fg, borderRadius: cq(1), height: "93%" }}>
            <div className="flex items-center justify-between" style={{ padding: `${cq(1.4)} ${cq(2)}`, borderBottom: `1px solid ${a.muted}` }}>
              <span className="serif" style={{ fontSize: cq(1.8) }}>Fieldnote</span><span className="mono" style={{ fontSize: cq(0.75), opacity: 0.6 }}>Email 1 of 4</span>
            </div>
            <div style={{ aspectRatio: "16/8", background: `linear-gradient(135deg, ${a.accent}, ${a.muted})` }} className="relative">
              <svg viewBox="0 0 60 30" className="absolute inset-0 h-full w-full" aria-hidden><path d="M22 8 L38 8 L33 22 L27 22 Z" fill="#fffaf2" opacity={0.9} /><rect x={24} y={22} width={12} height={2} fill="#fffaf2" /><path d="M30 2 q2 2 0 4" stroke="#fffaf2" fill="none" strokeWidth={0.6} /></svg>
            </div>
            <div className="flex flex-col" style={{ padding: cq(2), gap: cq(1) }}>
              <span className="serif" style={{ fontSize: cq(3), lineHeight: 1 }}>{a.headline}</span>
              <span style={{ fontSize: cq(1.05), opacity: 0.7 }}>{a.sub}</span>
              {["Grind medium-fine", "Bloom for 40 seconds", "Pour in slow circles"].map((s, i) => (
                <div key={s} className="flex items-center" style={{ gap: cq(1), fontSize: cq(1.05) }}><span className="grid place-items-center" style={{ width: cq(2.2), height: cq(2.2), borderRadius: 99, background: a.accent, color: "#fff", fontSize: cq(0.9) }}>{i + 1}</span>{s}</div>
              ))}
              <span className="w-fit" style={{ background: a.fg, color: "#fffaf2", fontSize: cq(1), padding: `${cq(0.9)} ${cq(1.8)}`, borderRadius: 99, marginTop: cq(0.6) }}>Shop the starter kit</span>
            </div>
          </div>
          <div className="absolute right-[6%] top-[22%] flex w-[18%] flex-col" style={{ gap: cq(1) }}>
            {["Welcome", "Brew guide", "Origin story", "Subscribe"].map((s, i) => (
              <div key={s} className="flex items-center" style={{ gap: cq(0.8), fontSize: cq(1), background: i === 0 ? a.fg : "transparent", color: i === 0 ? a.bg : a.fg, border: `1px solid ${a.fg}33`, padding: `${cq(0.8)} ${cq(1)}`, borderRadius: cq(0.6) }}>
                <span className="mono" style={{ fontSize: cq(0.8), opacity: 0.6 }}>D{[0, 2, 5, 9][i]}</span>{s}
              </div>
            ))}
          </div>
        </>
      );
      break;

    case "book":
      inner = (
        <>
          <div className="absolute left-[10%] top-[10%] w-[30%] shadow-[20px_30px_60px_-10px_rgba(0,0,0,.45)]" style={{ aspectRatio: "5.5/8.5", background: a.accent, color: "#f3e7d3", borderRadius: `${cq(0.3)} ${cq(0.8)} ${cq(0.8)} ${cq(0.3)}` }}>
            <div className="absolute inset-y-0 left-0 w-[5%]" style={{ background: "linear-gradient(90deg, rgba(0,0,0,.35), transparent)" }} />
            <svg viewBox="0 0 55 85" className="absolute inset-0 h-full w-full" aria-hidden>
              {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${50 + i * 4} Q 20 ${44 + i * 4} 55 ${52 + i * 4}`} stroke="#f3e7d3" strokeOpacity={0.35} strokeWidth={0.4} fill="none" />)}
              <circle cx={40} cy={26} r={6} fill="#f3e7d3" opacity={0.9} />
            </svg>
            <div className="absolute inset-x-[10%] top-[8%] text-center"><span className="mono" style={{ fontSize: cq(0.8), letterSpacing: "0.3em" }}>A NOVEL</span></div>
            <div className="absolute inset-x-[8%] bottom-[10%] text-center"><span className="serif" style={{ fontSize: cq(3.6), lineHeight: 0.9 }}>{a.headline}</span></div>
          </div>
          <div className="absolute right-[6%] top-[14%] grid w-[50%] grid-cols-2 shadow-2xl" style={{ aspectRatio: "11/8.5", background: "#fbf6ec", color: "#2a2018" }}>
            <div className="relative border-r border-black/10" style={{ padding: "12% 10% 12% 14%" }}>
              <div className="mono text-center" style={{ fontSize: cq(0.6), opacity: 0.6, marginBottom: cq(1) }}>THE SALT ROAD</div>
              {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ height: cq(0.35), background: "#2a2018", opacity: 0.55, marginBottom: cq(0.65), width: i === 13 ? "50%" : "100%" }} />)}
              <span className="absolute bottom-[5%] left-1/2 -translate-x-1/2" style={{ fontSize: cq(0.7) }}>14</span>
            </div>
            <div className="relative" style={{ padding: "26% 14% 12% 10%" }}>
              <div className="mono text-center" style={{ fontSize: cq(0.6), letterSpacing: "0.2em" }}>CHAPTER TWO</div>
              <div className="serif text-center" style={{ fontSize: cq(1.6), margin: `${cq(0.6)} 0 ${cq(1.4)}` }}>The Long Flats</div>
              <div className="flex" style={{ gap: cq(0.6) }}><span className="serif" style={{ fontSize: cq(3.6), lineHeight: 0.8, color: a.accent }}>T</span><div className="flex-1">{[0, 1, 2].map((i) => <div key={i} style={{ height: cq(0.35), background: "#2a2018", opacity: 0.55, marginBottom: cq(0.65) }} />)}</div></div>
              {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ height: cq(0.35), background: "#2a2018", opacity: 0.55, marginBottom: cq(0.65), width: i === 6 ? "70%" : "100%" }} />)}
              <span className="absolute bottom-[5%] left-1/2 -translate-x-1/2" style={{ fontSize: cq(0.7) }}>15</span>
            </div>
          </div>
          <span className="mono absolute bottom-[7%] right-[6%]" style={{ fontSize: cq(0.95), opacity: 0.6 }}>5.5 × 8.5 in · 11.5/15 · KDP-ready</span>
        </>
      );
      break;

    case "workflow": {
      const steps = ["Form", "AI classify", "CRM", "Approve", "Reply", "Booked"];
      inner = (
        <div className="absolute inset-[6%] flex flex-col justify-center" style={{ gap: cq(3) }}>
          <div className="flex items-center justify-between"><span className="display" style={{ fontSize: cq(4) }}>{a.headline}</span><span className="mono" style={{ fontSize: cq(1), color: a.accent }}>● Live run</span></div>
          <div className="relative grid grid-cols-6" style={{ gap: cq(1.4) }}>
            <div className="absolute left-[8%] right-[8%] top-1/2" style={{ height: 1, background: `repeating-linear-gradient(90deg, ${a.accent} 0 ${cq(0.8)}, transparent ${cq(0.8)} ${cq(1.6)})` }} />
            {steps.map((s, i) => (
              <div key={s} className="relative flex flex-col items-center text-center" style={{ gap: cq(0.8), background: i === 3 ? a.accent : a.muted, color: i === 3 ? a.bg : a.fg, padding: `${cq(1.6)} ${cq(0.6)}`, borderRadius: cq(1), border: `1px solid ${a.accent}55` }}>
                <span className="mono" style={{ fontSize: cq(0.75), opacity: 0.7 }}>0{i + 1}</span>
                <svg viewBox="0 0 24 24" style={{ width: cq(3), height: cq(3) }} fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
                  {[<path key="a" d="M4 5h16v14H4zM8 9h8M8 13h5" />, <path key="b" d="M12 3v3M12 18v3M3 12h3M18 12h3M7 7l9 9M17 7l-10 10" />, <path key="c" d="M4 7h16M4 12h16M4 17h10" />, <path key="d" d="M5 12l4 4 10-10" />, <path key="e" d="M4 6h16v10H8l-4 4z" />, <path key="f" d="M5 5h14v14H5zM5 10h14M10 5v5" />][i]}
                </svg>
                <span style={{ fontSize: cq(1.05), fontWeight: 600 }}>{s}</span>
              </div>
            ))}
          </div>
          <div className="mono flex justify-between" style={{ fontSize: cq(0.95), opacity: 0.55 }}><span>{a.sub}</span><span>Errors → Slack · retries ×3</span></div>
        </div>
      );
      break;
    }

    case "brand":
      inner = (
        <div className="absolute inset-[7%] grid grid-cols-5 grid-rows-4" style={{ gap: cq(1.4) }}>
          <div className="col-span-3 row-span-3 relative grid place-items-center" style={{ background: a.fg, color: a.bg, borderRadius: cq(0.8) }}>
            <svg viewBox="0 0 100 60" className="w-[55%]" aria-hidden><path d="M10 55 L10 5 L50 55 L50 5 M50 30 L90 30" stroke={a.bg} strokeWidth={4} fill="none" strokeLinecap="square" /><circle cx={90} cy={30} r={4} fill={a.accent} /></svg>
            <span className="absolute bottom-[7%] left-[6%]" style={{ fontSize: cq(2.2), fontWeight: 700, letterSpacing: "-0.03em" }}>{a.headline}</span>
            <span className="mono absolute bottom-[8%] right-[6%]" style={{ fontSize: cq(0.75), opacity: 0.6 }}>Primary lockup</span>
          </div>
          <div className="col-span-2 row-span-2 flex flex-col justify-between" style={{ background: a.accent, color: a.fg, borderRadius: cq(0.8), padding: cq(1.6) }}>
            <span className="mono" style={{ fontSize: cq(0.8) }}>Survey orange</span><span style={{ fontSize: cq(5), fontWeight: 800, lineHeight: 0.8 }}>Aa</span>
          </div>
          <div className="col-span-2 row-span-1 flex items-end" style={{ background: a.muted, borderRadius: cq(0.8), padding: cq(1.2) }}><span className="mono" style={{ fontSize: cq(0.8) }}>Concrete · #B9B5AC</span></div>
          <div className="col-span-2 row-span-1 relative overflow-hidden" style={{ border: `1px solid ${a.fg}33`, borderRadius: cq(0.8), padding: cq(1.2) }}>
            <span style={{ fontSize: cq(1.1), fontWeight: 700 }}>{a.headline} Studio</span><div style={{ fontSize: cq(0.85), opacity: 0.6 }}>{a.sub}</div>
            <svg className="absolute inset-0 h-full w-full opacity-30" aria-hidden><defs><pattern id="bg-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M12 0H0V12" fill="none" stroke={a.fg} strokeWidth={0.4} /></pattern></defs><rect width="100%" height="100%" fill="url(#bg-grid)" /></svg>
          </div>
          <div className="col-span-3 row-span-1 flex items-center justify-between" style={{ border: `1px solid ${a.fg}33`, borderRadius: cq(0.8), padding: `0 ${cq(1.6)}` }}>
            <span style={{ fontSize: cq(2.4), fontWeight: 300, letterSpacing: "-0.02em" }}>Grotesk 300 / 700</span><span className="mono" style={{ fontSize: cq(0.9) }}>Mono — annotations</span>
          </div>
        </div>
      );
      break;

    case "social":
      inner = (
        <div className="absolute inset-y-[6%] left-1/2 grid w-[60%] -translate-x-1/2 grid-cols-3" style={{ gap: cq(0.8) }}>
          {Array.from({ length: 9 }, (_, i) => {
            const kind = i % 4;
            const bg = [a.accent, a.fg, a.muted, "#f6f1e7"][kind];
            const fg = kind === 1 ? a.bg : kind === 0 ? "#fff" : a.fg;
            return (
              <div key={i} className="relative flex flex-col justify-between overflow-hidden" style={{ background: bg, color: fg, padding: cq(1.2), aspectRatio: "4/5" }}>
                <span className="mono" style={{ fontSize: cq(0.7), opacity: 0.8 }}>{["Care tip", "Plant story", "Behind the counter", "Your spaces"][kind]}</span>
                {kind === 2 ? (
                  <svg viewBox="0 0 40 40" className="mx-auto w-[70%]" aria-hidden><path d="M20 38 L20 18" stroke={a.fg} strokeWidth={1} /><path d="M20 22 C 6 20 4 8 12 4 C 18 8 20 14 20 22 Z M20 18 C 30 18 36 8 30 2 C 24 6 20 10 20 18 Z" fill="#2f6b3c" /><rect x={13} y={30} width={14} height={9} fill={a.accent} /></svg>
                ) : (
                  <span className={kind === 3 ? "art-italic" : "display"} style={{ fontSize: cq(kind === 3 ? 2 : 1.7), lineHeight: 1 }}>{[a.headline, "Meet Ruth, 40 years old", "", "Monday light, Lisbon"][kind]}</span>
                )}
                <span className="mono" style={{ fontSize: cq(0.6), opacity: 0.6 }}>@verdant.co</span>
              </div>
            );
          })}
        </div>
      );
      break;

    case "board": {
      const cols: [string, string[]][] = [["Inbox", ["Quote follow-ups", "Supplier research", "Invoice batch"]], ["In progress", ["CRM clean-up", "Interview scheduling", "SOP: onboarding"]], ["Done", ["Weekly report", "Travel booking", "Data import", "Calendar audit"]]];
      inner = (
        <div className="absolute inset-[6%] flex flex-col" style={{ gap: cq(2) }}>
          <div className="flex items-end justify-between"><span className="display" style={{ fontSize: cq(4) }}>{a.headline}</span><span className="mono" style={{ fontSize: cq(1), opacity: 0.7 }}>{a.sub}</span></div>
          <div className="grid flex-1 grid-cols-3" style={{ gap: cq(1.6) }}>
            {cols.map(([t, cards], ci) => (
              <div key={t} className="flex flex-col" style={{ gap: cq(1), background: `${a.muted}88`, padding: cq(1.2), borderRadius: cq(1) }}>
                <span className="mono flex justify-between" style={{ fontSize: cq(0.85) }}>{t}<span>{cards.length}</span></span>
                {cards.map((c, i) => (
                  <div key={c} className="flex flex-col" style={{ background: "#fff", padding: cq(1.1), borderRadius: cq(0.6), gap: cq(0.6), boxShadow: "0 4px 14px -8px rgba(0,0,0,.3)" }}>
                    <span style={{ fontSize: cq(1.1), fontWeight: 600, textDecoration: ci === 2 ? "line-through" : "none", opacity: ci === 2 ? 0.55 : 1 }}>{c}</span>
                    <div className="flex items-center justify-between"><span style={{ fontSize: cq(0.75), color: a.accent }}>{["Admin", "CRM", "Research", "Docs"][(i + ci) % 4]}</span><span style={{ width: cq(1.6), height: cq(1.6), borderRadius: 99, background: a.muted }} /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
      break;
    }

    case "film":
      inner = (
        <div className="absolute inset-[6%] flex flex-col" style={{ gap: cq(1.6) }}>
          <div className="relative flex-1 overflow-hidden" style={{ background: `radial-gradient(60% 80% at 40% 70%, ${a.accent}, #5a1d0c 45%, #0b0605 80%)`, borderRadius: cq(0.6) }}>
            <div className="absolute inset-x-0 top-0 h-[9%] bg-black" /><div className="absolute inset-x-0 bottom-0 h-[9%] bg-black" />
            <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
              <path d="M20 45 Q 25 25 30 32 Q 34 18 40 30 Q 44 22 48 45 Z" fill="#ffcf7a" opacity={0.5} />
              <ellipse cx={70} cy={40} rx={16} ry={4} fill="#000" opacity={0.4} /><path d="M58 38 Q 70 26 82 38 Z" fill="#c98b4c" opacity={0.85} />
            </svg>
            <span className="art-italic absolute bottom-[16%] left-[5%]" style={{ fontSize: cq(4.2), lineHeight: 0.9 }}>{a.headline}</span>
            <span className="mono absolute right-[4%] top-[13%]" style={{ fontSize: cq(0.85), opacity: 0.8 }}>SC 04 · TK 2</span>
          </div>
          <div className="flex" style={{ gap: cq(0.6), height: "16%" }}>
            {Array.from({ length: 8 }, (_, i) => <div key={i} className="flex-1" style={{ borderRadius: cq(0.4), background: `linear-gradient(135deg, ${i % 3 === 0 ? a.accent : "#3a2018"}, #120807)`, outline: i === 3 ? `2px solid ${a.fg}` : "none" }} />)}
          </div>
          <span className="mono" style={{ fontSize: cq(0.95), opacity: 0.6 }}>{a.sub}</span>
        </div>
      );
      break;

    case "manuscript":
      inner = (
        <div className="absolute left-1/2 top-[7%] h-[100%] w-[54%] -translate-x-1/2 shadow-2xl" style={{ background: "#fffdf8", color: "#231a12", padding: "6% 8%" }}>
          <div className="serif" style={{ fontSize: cq(3), lineHeight: 1 }}>{a.headline}</div>
          <div className="art-italic" style={{ fontSize: cq(1.4), opacity: 0.6, marginBottom: cq(2) }}>{a.sub}</div>
          <p style={{ fontSize: cq(1.15), lineHeight: 1.7 }}>
            Most promises fail <del style={{ color: a.accent }}>not because they were too big, but actually because in the end</del> <ins style={{ color: a.accent, textDecoration: "none", borderBottom: `1px solid ${a.accent}` }}>quietly,</ins> in the small hours between saying and doing. <del style={{ color: a.accent }}>It is important to note that</del> A ledger of small promises kept is how trust compounds.
          </p>
          <div className="absolute right-[-22%] top-[30%] w-[34%] shadow-lg" style={{ background: "#fff6d6", padding: cq(1.2), fontSize: cq(0.95), lineHeight: 1.4, transform: "rotate(2deg)" }}>
            <span className="mono" style={{ fontSize: cq(0.7), color: a.accent }}>Editor</span><br />Lead with the bakery example — it&apos;s your strongest proof.
          </div>
          {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ height: cq(0.4), background: "#231a12", opacity: 0.25, marginTop: cq(1.4), width: i === 5 ? "40%" : "100%" }} />)}
        </div>
      );
      break;

    case "deck":
      inner = (
        <div className="absolute inset-[8%] flex flex-col shadow-2xl" style={{ background: a.bg, border: `1px solid ${a.fg}22`, padding: "4%", borderRadius: cq(0.8) }}>
          <div className="mono flex justify-between" style={{ fontSize: cq(0.85), opacity: 0.6 }}><span>{a.sub}</span><span>04 / 14</span></div>
          <span className="display" style={{ fontSize: cq(4.6), marginTop: cq(2), maxWidth: "70%" }}>{a.headline}</span>
          <div className="mt-auto flex items-end" style={{ gap: cq(2), height: "45%" }}>
            {[22, 30, 38, 52, 70, 96].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center justify-end" style={{ gap: cq(0.6), height: "100%" }}>
                <div className="w-full" style={{ height: `${h}%`, background: i === 5 ? a.accent : a.muted, borderRadius: `${cq(0.4)} ${cq(0.4)} 0 0` }} />
                <span className="mono" style={{ fontSize: cq(0.75), opacity: 0.6 }}>{2021 + i}</span>
              </div>
            ))}
          </div>
          <span style={{ fontSize: cq(0.8), opacity: 0.5, marginTop: cq(1) }}>Illustrative chart — concept deck. Real decks cite every figure.</span>
        </div>
      );
      break;
  }

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={base} aria-hidden>
      {inner}
    </div>
  );
}
