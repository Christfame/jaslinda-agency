"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";

type Spec = Record<string, any> & { p: { bg: string; fg: string; ac: string; mu: string }; brand: string };
const mono = { fontFamily: "var(--font-jetbrains), ui-monospace, monospace" };
const COLORS = ["#5B8DEF", "#F5A524", "#7C66DC", "#30A46C", "#E5484D", "#12A3B8"];
const clock = () => new Date().toLocaleTimeString("en-GB");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * A working automation demo: press Run and every step executes in turn, with a live log.
 * It is simulated in the browser; nothing is sent anywhere.
 */
export function AutomationRun({ s }: { s: Spec }) {
  const steps: string[][] = s.steps;
  const log: string[] = s.log ?? [];
  const N = steps.length;
  const [input, setInput] = useState<string>(log[0] ?? steps[0][1]);
  const [state, setState] = useState<("idle" | "run" | "done" | "wait")[]>(steps.map(() => "idle"));
  const [lines, setLines] = useState<{ t: string; m: string; k: "in" | "ok" | "wait" | "end" }[]>([]);
  const [phase, setPhase] = useState<"idle" | "running" | "waiting" | "done">("idle");
  const [took, setTook] = useState(0);
  const approve = useRef<(() => void) | null>(null);
  const alive = useRef(true);
  const logBox = useRef<HTMLDivElement>(null);
  useEffect(() => () => { alive.current = false; }, []);
  useEffect(() => { logBox.current?.scrollTo({ top: logBox.current.scrollHeight, behavior: "smooth" }); }, [lines]);

  // Which log line is reported after which step.
  const at = (j: number) => Math.min(N - 1, Math.round(((j + 1) * N) / Math.max(1, log.length)) - 1);
  const gate = steps.findIndex(([, , note], i) => i === s.branchAt && /approv/i.test(note ?? ""));

  async function run() {
    if (phase === "running" || phase === "waiting") return;
    const t0 = performance.now();
    setPhase("running"); setState(steps.map(() => "idle"));
    const add = (m: string, k: "in" | "ok" | "wait" | "end" = "ok") => alive.current && setLines((x) => [...x, { t: clock(), m, k }]);
    setLines([{ t: clock(), m: `Trigger fired: ${steps[0][0]} · "${input.trim() || steps[0][1]}"`, k: "in" }]);
    for (let i = 0; i < N; i++) {
      if (!alive.current) return;
      setState((x) => x.map((v, j) => (j === i ? "run" : v)));
      await sleep(750 + (i % 2) * 250);
      if (i === gate) {
        setState((x) => x.map((v, j) => (j === i ? "wait" : v)));
        setPhase("waiting"); add(`${steps[i][0]}: waiting for approval…`, "wait");
        await new Promise<void>((r) => { approve.current = r; });
        approve.current = null; setPhase("running"); add(`${steps[i][0]}: approved`, "ok");
      }
      setState((x) => x.map((v, j) => (j === i ? "done" : v)));
      add(`${steps[i][0]} → ${steps[i][1]}`);
      log.forEach((l, j) => { if (j > 0 && at(j) === i) add(l); });
    }
    setTook((performance.now() - t0) / 1000);
    add(`Run complete · ${N} steps · 0 errors`, "end"); setPhase("done");
  }

  const p = s.p;
  const dark = !!s.dark;
  const card = dark ? "#1f2027" : "#fff";
  return (
    <div style={{ background: dark ? "#14151a" : "#F6F5F2", color: dark ? "#eee" : "#1a1a1a", borderRadius: 16, padding: "clamp(14px,3vw,26px)", backgroundImage: `radial-gradient(${dark ? "#ffffff14" : "#00000012"} 1px, transparent 1px)`, backgroundSize: "18px 18px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div style={{ ...mono, fontSize: 12 }}><b>{s.title}</b> <span style={{ opacity: 0.55 }}>· built in {s.tool}</span></div>
        <span style={{ ...mono, fontSize: 11, padding: "5px 10px", borderRadius: 99, color: "#fff", background: phase === "done" ? "#30A46C" : phase === "waiting" ? "#F5A524" : phase === "running" ? "#5B8DEF" : "#888" }}>
          {phase === "done" ? `● Completed in ${took.toFixed(1)}s` : phase === "waiting" ? "● Waiting for approval" : phase === "running" ? "● Running…" : "● Ready · test mode"}
        </span>
      </div>

      <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "start" }}>
        <div>
          <label style={{ ...mono, fontSize: 11, opacity: 0.7, display: "block", marginBottom: 6 }}>TEST TRIGGER · {steps[0][0].toUpperCase()}</label>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} disabled={phase === "running" || phase === "waiting"}
              style={{ flex: "1 1 200px", minWidth: 0, padding: "11px 12px", borderRadius: 10, border: `1px solid ${dark ? "#333" : "#0002"}`, background: card, color: "inherit", fontSize: 14 }} aria-label="Test input" />
            <button type="button" onClick={run} disabled={phase === "running" || phase === "waiting"}
              style={{ padding: "11px 18px", borderRadius: 10, background: p.ac, color: "#fff", fontWeight: 700, fontSize: 14, opacity: phase === "running" || phase === "waiting" ? 0.5 : 1, cursor: "pointer" }}>
              {phase === "done" ? "↻ Run again" : "▶ Run automation"}
            </button>
          </div>

          <ol style={{ listStyle: "none", padding: 0, margin: "18px 0 0", display: "grid", gap: 0 }}>
            {steps.map(([app, action, note], i) => {
              const st = state[i];
              return (
                <li key={i} style={{ display: "grid", gridTemplateColumns: "34px 1fr", gap: 12 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <span style={{ width: 34, height: 34, borderRadius: 10, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 12, color: "#fff", transition: "all .3s",
                      background: st === "done" ? "#30A46C" : st === "wait" ? "#F5A524" : COLORS[i % 6], boxShadow: st === "run" ? `0 0 0 5px ${COLORS[i % 6]}40` : "none", opacity: st === "idle" && phase !== "idle" ? 0.45 : 1 }}>
                      {st === "done" ? "✓" : st === "run" ? <Spin /> : app.slice(0, 2)}
                    </span>
                    {i < N - 1 && <span style={{ width: 2, flex: 1, minHeight: 16, background: st === "done" ? "#30A46C" : dark ? "#444" : "#ccc", transition: "background .3s" }} />}
                  </div>
                  <div style={{ background: card, borderRadius: 12, padding: "9px 12px", marginBottom: 10, border: `1px solid ${st === "run" ? COLORS[i % 6] : st === "wait" ? "#F5A524" : dark ? "#333" : "#0001"}`, transition: "border .3s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><b style={{ fontSize: 13.5 }}>{app}</b>{note && <span style={{ ...mono, fontSize: 10, color: p.ac }}>{note}</span>}</div>
                    <div style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>{action}</div>
                    {st === "wait" && (
                      <button type="button" onClick={() => approve.current?.()} style={{ marginTop: 8, padding: "7px 12px", borderRadius: 8, background: "#F5A524", color: "#1a1a1a", fontWeight: 700, fontSize: 12.5, cursor: "pointer" }}>✓ Approve as manager</button>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div style={{ background: "#0d0e12", color: "#cfd6e4", borderRadius: 12, overflow: "hidden", alignSelf: "stretch", display: "flex", flexDirection: "column", minHeight: 260 }}>
          <div style={{ ...mono, fontSize: 11, padding: "10px 14px", borderBottom: "1px solid #ffffff14", display: "flex", justifyContent: "space-between" }}><span>Execution log</span><span style={{ opacity: 0.5 }}>{s.brand}</span></div>
          <div ref={logBox} style={{ ...mono, fontSize: 12, lineHeight: 1.7, padding: 14, overflowY: "auto", flex: 1, maxHeight: 420 }}>
            {lines.length === 0 && <div style={{ opacity: 0.5 }}>Press “Run automation” to watch each step execute.<br />Edit the test input first if you like.</div>}
            {lines.map((l, i) => (
              <div key={i} style={{ animation: "fadeUp .3s ease" }}>
                <span style={{ color: l.k === "wait" ? "#F5A524" : l.k === "in" ? "#7FB2FF" : "#7CF2C4" }}>{l.k === "wait" ? "⏸" : l.k === "in" ? "⚡" : "✓"}</span>{" "}
                <span style={{ opacity: 0.45 }}>{l.t}</span>{" "}
                <span style={{ fontWeight: l.k === "end" ? 700 : 400 }}>{l.m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p style={{ ...mono, fontSize: 11, opacity: 0.6, margin: "14px 0 0" }}>Sample · simulated run in your browser. No data is sent anywhere. A real build connects to the live accounts ({s.tool}).</p>
      <style>{"@keyframes fadeUp{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}@keyframes spin{to{transform:rotate(360deg)}}"}</style>
    </div>
  );
}

const Spin = () => <span style={{ width: 14, height: 14, border: "2px solid #fff", borderRightColor: "transparent", borderRadius: 99, display: "inline-block", animation: "spin .7s linear infinite" }} />;

/** A scripted chat you can step through: tap the suggested message and the assistant replies. */
export function ChatDemo({ s }: { s: Spec }) {
  const script: string[][] = s.messages;
  const { p } = s;
  const [shown, setShown] = useState<string[][]>([]);
  const [i, setI] = useState(0);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [shown, typing]);

  // Plays bot and system messages from position k until the next user turn.
  async function playFrom(k: number) {
    let j = k;
    while (j < script.length && script[j][0] !== "u") {
      if (script[j][0] === "b") { setTyping(true); await sleep(700 + Math.min(1400, script[j][1].length * 12)); setTyping(false); }
      else await sleep(300);
      if (!alive.current) return;
      const m = script[j]; setShown((x) => [...x, m]); j++;
    }
    setI(j);
  }
  useEffect(() => { playFrom(0); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const next = script[i]?.[0] === "u" ? script[i][1] : null;
  async function send(msg: string, scripted: boolean) {
    if (typing) return;
    setShown((x) => [...x, ["u", msg]]); setText("");
    if (scripted) { await playFrom(i + 1); return; }
    setTyping(true); await sleep(900); setTyping(false);
    setShown((x) => [...x, ["b", next ? `This is a scripted sample, so I can only follow the demo conversation. Try tapping “${next}”.` : "This is a scripted sample. In a real build I'd answer from the business's own knowledge base and systems."]]);
  }
  const done = i >= script.length;
  const restart = () => { setShown([]); setI(0); playFrom(0); };

  return (
    <div style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center", background: p.mu, borderRadius: 16, padding: "clamp(14px,3vw,30px)" }}>
      <div style={{ background: "#fff", color: "#1a1a1a", borderRadius: 18, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(0,0,0,.45)", maxWidth: 400, width: "100%", justifySelf: "center" }}>
        <div style={{ background: p.ac, color: p.bg, padding: "14px 16px", display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ width: 34, height: 34, borderRadius: 99, background: p.bg, color: p.ac, display: "grid", placeItems: "center", fontWeight: 800 }}>{s.bot[0]}</span>
          <div><b style={{ fontSize: 14 }}>{s.bot}</b><div style={{ fontSize: 11, opacity: 0.85 }}>{typing ? "typing…" : s.botLine ?? "AI assistant · replies instantly"}</div></div>
        </div>
        <div ref={box} style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8, background: "#F7F7F5", height: 360, overflowY: "auto" }}>
          {shown.map(([who, t], k) => (
            <div key={k} style={{ alignSelf: who === "u" ? "flex-end" : who === "sys" ? "center" : "flex-start", maxWidth: "84%", fontSize: 13.5, lineHeight: 1.45, padding: who === "sys" ? 0 : "8px 11px", borderRadius: 14, animation: "fadeUp .3s ease",
              background: who === "u" ? p.fg : who === "sys" ? "transparent" : "#fff", color: who === "u" ? p.bg : who === "sys" ? "#777" : "#1a1a1a", boxShadow: who === "b" ? "0 1px 2px #0001" : undefined, ...(who === "sys" ? { ...mono, fontSize: 10.5 } : {}) }}>{who === "sys" ? `⚙ ${t}` : t}</div>
          ))}
          {typing && <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: 14, padding: "10px 14px", letterSpacing: 3, color: "#999" }}>•••</div>}
        </div>
        <div style={{ padding: 10, borderTop: "1px solid #eee", display: "grid", gap: 8 }}>
          {next && !typing && <button type="button" onClick={() => send(next, true)} style={{ textAlign: "left", fontSize: 13, padding: "8px 11px", borderRadius: 12, border: `1px dashed ${p.ac}`, color: "#1a1a1a", background: "#fff", cursor: "pointer" }}>Tap to send: “{next}”</button>}
          {done && (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {(s.quick ?? []).map((q: string) => <button type="button" key={q} onClick={() => send(q, false)} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 99, border: `1px solid ${p.ac}`, color: p.ac, background: "#fff", cursor: "pointer" }}>{q}</button>)}
              <button type="button" onClick={restart} style={{ fontSize: 12, padding: "6px 10px", borderRadius: 99, background: "#1a1a1a", color: "#fff", cursor: "pointer" }}>↻ Replay</button>
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text.trim(), false); }} style={{ display: "flex", gap: 6 }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message…" aria-label="Message" style={{ flex: 1, minWidth: 0, padding: "9px 11px", borderRadius: 10, border: "1px solid #ddd", fontSize: 13.5 }} />
            <button type="submit" style={{ padding: "0 14px", borderRadius: 10, background: p.ac, color: "#fff", fontWeight: 700, cursor: "pointer" }}>↑</button>
          </form>
        </div>
      </div>
      <div style={{ color: p.fg }}>
        <div style={{ ...mono, fontSize: 11, opacity: 0.7, marginBottom: 10 }}>{s.sideTitle ?? "WHAT IT'S CONNECTED TO"}</div>
        {(s.side as string[][]).map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "10px 0", borderTop: `1px solid ${p.fg}25`, fontSize: 14 }}><b>{a}</b><span style={{ opacity: 0.75, textAlign: "right" }}>{b}</span></div>)}
        <p style={{ ...mono, fontSize: 11, opacity: 0.65, marginTop: 14 }}>Sample · scripted demo conversation. Nothing you type is stored or sent.</p>
      </div>
      <style>{"@keyframes fadeUp{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}"}</style>
    </div>
  );
}
