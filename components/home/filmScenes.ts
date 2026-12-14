/**
 * Placeholder brand film — eight code-rendered scenes, one per discipline.
 * Each draw() receives scene progress p ∈ [0,1] and global time t (seconds).
 * This is intentionally a designed placeholder, not a substitute for the real film.
 */
export type Scene = { label: string; word: string; accent: string; draw: (c: CanvasRenderingContext2D, w: number, h: number, p: number, t: number, accent: string) => void };

const INK = "#0D0C0A", PAPER = "#EFE9DF";
const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
const seg = (p: number, a: number, b: number) => ease((p - a) / (b - a));

function rr(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
}

export const SCENES: Scene[] = [
  {
    label: "Website design & development", word: "BUILD", accent: "#F2471B",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.46;
      const bw = 760 * s, bh = 470 * s, x = cx - bw / 2, y = cy - bh / 2;
      c.strokeStyle = "rgba(239,233,223,.12)"; c.lineWidth = 1;
      for (let i = 0; i < 24; i++) { const gx = (i / 24) * w + ((t * 12) % (w / 24)); c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, h); c.stroke(); }
      const k = seg(p, 0, 0.25);
      c.save(); c.globalAlpha = k; c.strokeStyle = PAPER; c.lineWidth = 1.5 * s;
      rr(c, x, y, bw * k, bh, 10 * s); c.stroke();
      c.beginPath(); c.moveTo(x, y + 36 * s); c.lineTo(x + bw * k, y + 36 * s); c.stroke();
      [A, PAPER, PAPER].forEach((col, i) => { c.fillStyle = col; c.globalAlpha = k * (i ? 0.4 : 1); c.beginPath(); c.arc(x + 22 * s + i * 18 * s, y + 18 * s, 5 * s, 0, 7); c.fill(); });
      c.globalAlpha = 1;
      const b1 = seg(p, 0.2, 0.45); c.fillStyle = PAPER; c.fillRect(x + 40 * s, y + 80 * s, 380 * s * b1, 54 * s);
      const b2 = seg(p, 0.28, 0.5); c.globalAlpha = 0.35; c.fillRect(x + 40 * s, y + 150 * s, 300 * s * b2, 14 * s); c.fillRect(x + 40 * s, y + 174 * s, 250 * s * b2, 14 * s);
      c.globalAlpha = 1; const b3 = seg(p, 0.36, 0.55); c.fillStyle = A; rr(c, x + 40 * s, y + 214 * s, 150 * s * b3, 46 * s, 23 * s); c.fill();
      const b4 = seg(p, 0.42, 0.7); c.fillStyle = A; c.globalAlpha = 0.85; c.fillRect(x + 470 * s, y + 80 * s + (1 - b4) * 120 * s, 250 * s, 330 * s * b4);
      c.globalAlpha = 1; c.fillStyle = INK; c.font = `600 ${16 * s}px monospace`; c.fillText("<Hero />", x + 490 * s, y + 110 * s);
      for (let i = 0; i < 3; i++) { const b = seg(p, 0.5 + i * 0.06, 0.75 + i * 0.06); c.fillStyle = PAPER; c.globalAlpha = 0.12; c.fillRect(x + 40 * s + i * 140 * s, y + 300 * s + (1 - b) * 40 * s, 124 * s, 130 * s * b); }
      const ph = seg(p, 0.6, 0.85); c.globalAlpha = ph; c.strokeStyle = A; c.lineWidth = 2 * s;
      rr(c, x + bw - 40 * s, y + bh - 260 * s + (1 - ph) * 60 * s, 150 * s, 300 * s, 22 * s); c.stroke();
      c.restore();
    },
  },
  {
    label: "Graphic design & branding", word: "BRAND", accent: "#F2471B",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.46;
      const a = seg(p, 0, 0.35), b = seg(p, 0.2, 0.55), d = seg(p, 0.45, 0.8);
      c.save(); c.translate(cx, cy); c.rotate((1 - a) * -0.6 + Math.sin(t * 0.5) * 0.02);
      c.fillStyle = A; c.beginPath(); c.arc(-80 * s, -80 * s, 170 * s * a, 0, Math.PI * 2); c.fill();
      c.fillStyle = PAPER; c.fillRect(0, 0, 230 * s * b, 230 * s * b);
      c.fillStyle = INK; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 230 * s * d, 0, Math.PI / 2); c.closePath(); c.fill();
      c.restore();
      c.save(); c.strokeStyle = "rgba(239,233,223,.35)"; c.setLineDash([2 * s, 10 * s]); c.lineDashOffset = -t * 20;
      c.beginPath(); c.arc(cx, cy, 300 * s, 0, Math.PI * 2 * d); c.stroke(); c.restore();
      ["#0D0C0A", A, PAPER, "#8C857A", "#2B3BFF"].forEach((col, i) => {
        const k = seg(p, 0.5 + i * 0.05, 0.7 + i * 0.05);
        c.fillStyle = col; c.strokeStyle = "rgba(239,233,223,.3)";
        c.fillRect(cx + 200 * s + i * 46 * s, cy - 300 * s + (1 - k) * 30 * s, 38 * s, 38 * s * k); c.strokeRect(cx + 200 * s + i * 46 * s, cy - 300 * s, 38 * s, 38 * s * k);
      });
      c.globalAlpha = seg(p, 0.55, 0.8); c.fillStyle = PAPER; c.font = `italic ${110 * s}px "Instrument Serif", serif`; c.fillText("Aa", cx + 210 * s, cy + 290 * s); c.globalAlpha = 1;
    },
  },
  {
    label: "AI automation & agents", word: "AUTOMATE", accent: "#7CF2C4",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.48;
      const nodes = Array.from({ length: 6 }, (_, i) => ({ x: cx + (i - 2.5) * 150 * s, y: cy + Math.sin(i * 1.7) * 120 * s }));
      const labels = ["Form", "Classify", "Enrich", "Approve", "Reply", "Booked"];
      c.lineWidth = 1.5 * s;
      nodes.forEach((n, i) => {
        if (i === 0) return; const m = nodes[i - 1]; const k = seg(p, 0.08 + i * 0.08, 0.2 + i * 0.08);
        c.strokeStyle = "rgba(124,242,196,.45)"; c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(m.x + (n.x - m.x) * k, m.y + (n.y - m.y) * k); c.stroke();
      });
      const pulse = (t * 0.6) % 1; const idx = Math.floor(pulse * 5); const f = (pulse * 5) % 1;
      if (p > 0.6) { const a = nodes[idx], b = nodes[idx + 1]; c.fillStyle = A; c.beginPath(); c.arc(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 6 * s, 0, 7); c.fill(); }
      nodes.forEach((n, i) => {
        const k = seg(p, 0.05 + i * 0.08, 0.2 + i * 0.08);
        c.fillStyle = i === 3 ? A : "#141c33"; c.strokeStyle = A; rr(c, n.x - 56 * s, n.y - 30 * s * k, 112 * s, 60 * s * k, 12 * s); c.fill(); c.stroke();
        c.globalAlpha = k; c.fillStyle = i === 3 ? INK : PAPER; c.font = `500 ${15 * s}px monospace`; c.textAlign = "center"; c.fillText(labels[i], n.x, n.y + 5 * s); c.globalAlpha = 1; c.textAlign = "start";
      });
      for (let i = 0; i < 40; i++) { const a = i * 2.4 + t * 0.1; const r = (200 + (i * 37) % 260) * s; c.fillStyle = `rgba(124,242,196,${0.08 + (i % 5) * 0.04})`; c.fillRect(cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r * 0.8, 2 * s, 2 * s); }
    },
  },
  {
    label: "AI UGC & video creation", word: "PLAY", accent: "#FF8A3D",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.47;
      const pw = 250 * s, ph = 520 * s, k = seg(p, 0, 0.3);
      [-1, 1].forEach((side) => {
        c.save(); c.translate(cx + side * 230 * s * k, cy + 20 * s); c.rotate(side * 0.14 * k); c.globalAlpha = 0.45 * k;
        c.fillStyle = "#3a2018"; rr(c, -pw * 0.4, -ph * 0.4, pw * 0.8, ph * 0.8, 26 * s); c.fill(); c.restore();
      });
      c.save(); c.translate(cx, cy);
      const g = c.createRadialGradient(0, -80 * s, 10 * s, 0, 0, 380 * s); g.addColorStop(0, "#6b3a2a"); g.addColorStop(1, "#1a0e0b");
      c.fillStyle = g; rr(c, -pw / 2, -ph / 2 + (1 - k) * 80 * s, pw, ph, 34 * s); c.fill();
      c.strokeStyle = "#000"; c.lineWidth = 8 * s; c.stroke();
      c.fillStyle = "#d9a184"; c.beginPath(); c.arc(0, -70 * s, 44 * s, 0, 7); c.fill();
      c.fillStyle = A; c.beginPath(); c.moveTo(-100 * s, ph / 2 - 10 * s); c.quadraticCurveTo(-90 * s, -10 * s, 0, -12 * s); c.quadraticCurveTo(90 * s, -10 * s, 100 * s, ph / 2 - 10 * s); c.fill();
      const words = ["I", "stopped", "skipping", "this", "one", "step"]; const shown = Math.floor(seg(p, 0.3, 0.8) * words.length);
      c.font = `900 ${22 * s}px sans-serif`; c.textAlign = "center";
      const line = words.slice(0, shown).join(" ");
      if (line) { const m = c.measureText(line).width; c.fillStyle = "#fff"; c.fillRect(-m / 2 - 8 * s, 110 * s, m + 16 * s, 34 * s); c.fillStyle = "#111"; c.fillText(line, 0, 135 * s); }
      c.textAlign = "start";
      if (Math.floor(t * 2) % 2) { c.fillStyle = "#ff3b30"; c.beginPath(); c.arc(-pw / 2 + 26 * s, -ph / 2 + 30 * s, 6 * s, 0, 7); c.fill(); }
      c.fillStyle = PAPER; c.font = `500 ${12 * s}px monospace`; const tc = (p * 22).toFixed(1).padStart(4, "0"); c.fillText(`00:${tc}`, -pw / 2 + 40 * s, -ph / 2 + 34 * s);
      c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(-pw / 2 + 20 * s, ph / 2 - 26 * s, pw - 40 * s, 4 * s); c.fillStyle = "#fff"; c.fillRect(-pw / 2 + 20 * s, ph / 2 - 26 * s, (pw - 40 * s) * p, 4 * s);
      c.restore();
    },
  },
  {
    label: "Social media marketing", word: "ENGAGE", accent: "#E23B6B",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.47;
      [110, 190, 270, 350].forEach((r, i) => {
        const k = seg(p, i * 0.1, 0.3 + i * 0.1);
        c.strokeStyle = "rgba(239,233,223,.18)"; c.beginPath(); c.ellipse(cx, cy, r * s, r * 0.9 * s, 0, 0, Math.PI * 2 * k); c.stroke();
        for (let j = 0; j < i + 2; j++) {
          const a = t * (0.25 - i * 0.04) * (i % 2 ? -1 : 1) + (j / (i + 2)) * Math.PI * 2;
          const x = cx + Math.cos(a) * r * s, y = cy + Math.sin(a) * r * 0.9 * s;
          c.globalAlpha = k; c.fillStyle = j % 3 === 0 ? A : j % 3 === 1 ? PAPER : "#8C857A"; rr(c, x - 22 * s, y - 26 * s, 44 * s, 52 * s, 6 * s); c.fill();
          if (j % 3 === 0) { c.fillStyle = "#fff"; c.beginPath(); const hx = x, hy = y - 2 * s, hs = 7 * s; c.moveTo(hx, hy + hs); c.bezierCurveTo(hx - hs * 2, hy - hs * 0.5, hx - hs * 0.5, hy - hs * 2, hx, hy - hs * 0.6); c.bezierCurveTo(hx + hs * 0.5, hy - hs * 2, hx + hs * 2, hy - hs * 0.5, hx, hy + hs); c.fill(); }
          c.globalAlpha = 1;
        }
      });
      c.fillStyle = A; c.beginPath(); c.arc(cx, cy, 46 * s * seg(p, 0.1, 0.4), 0, 7); c.fill();
    },
  },
  {
    label: "E-commerce & online stores", word: "SELL", accent: "#3FBF85",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.47;
      for (let i = 0; i < 9; i++) {
        const col = i % 3, row = Math.floor(i / 3); const k = seg(p, 0.05 + i * 0.05, 0.3 + i * 0.05);
        const x = cx + (col - 1) * 170 * s - 70 * s, y = cy + (row - 1) * 170 * s - 70 * s + (1 - k) * 40 * s;
        c.globalAlpha = k; c.fillStyle = i === 4 ? A : "rgba(239,233,223,.08)"; c.strokeStyle = "rgba(239,233,223,.2)";
        rr(c, x, y, 140 * s, 140 * s, 14 * s); c.fill(); c.stroke();
        c.fillStyle = i === 4 ? "#fff" : "rgba(239,233,223,.5)"; rr(c, x + 56 * s, y + 28 * s, 28 * s, 74 * s, 8 * s); c.fill();
        c.fillStyle = "rgba(239,233,223,.4)"; c.fillRect(x + 14 * s, y + 116 * s, 60 * s, 6 * s); c.globalAlpha = 1;
      }
      const ck = seg(p, 0.55, 0.85);
      c.save(); c.globalAlpha = ck; c.fillStyle = PAPER; rr(c, cx + 200 * s, cy - 250 * s, 170 * s, 54 * s, 27 * s); c.fill();
      c.fillStyle = INK; c.font = `600 ${17 * s}px sans-serif`; c.fillText("Added to bag ✓", cx + 222 * s, cy - 217 * s); c.restore();
      const fly = seg(p, 0.45, 0.65); if (fly > 0 && fly < 1) { c.fillStyle = A; c.beginPath(); c.arc(cx + (285 * s) * fly, cy - (225 * s) * fly - Math.sin(fly * Math.PI) * 80 * s, 10 * s, 0, 7); c.fill(); }
    },
  },
  {
    label: "Publishing & creative writing", word: "WRITE", accent: "#E0B36A",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.47;
      const k = seg(p, 0, 0.3);
      c.save(); c.translate(cx, cy);
      c.fillStyle = "#f3ecdd"; c.beginPath(); c.moveTo(0, -240 * s); c.quadraticCurveTo(-180 * s * k, -270 * s, -360 * s * k, -230 * s); c.lineTo(-360 * s * k, 240 * s); c.quadraticCurveTo(-180 * s * k, 210 * s, 0, 240 * s); c.fill();
      c.beginPath(); c.moveTo(0, -240 * s); c.quadraticCurveTo(180 * s * k, -270 * s, 360 * s * k, -230 * s); c.lineTo(360 * s * k, 240 * s); c.quadraticCurveTo(180 * s * k, 210 * s, 0, 240 * s); c.fill();
      c.strokeStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.moveTo(0, -240 * s); c.lineTo(0, 240 * s); c.stroke();
      c.fillStyle = "#1c1410";
      for (let i = 0; i < 16; i++) { const l = seg(p, 0.25 + i * 0.03, 0.4 + i * 0.03); c.globalAlpha = 0.55; c.fillRect(-320 * s, -170 * s + i * 24 * s, (i === 15 ? 150 : 280) * s * l, 5 * s); }
      c.globalAlpha = 1; c.fillStyle = "#9C2B1E"; c.font = `${120 * s * seg(p, 0.3, 0.5)}px "Instrument Serif", serif`; c.fillText("T", 40 * s, -80 * s);
      c.fillStyle = "#1c1410"; c.font = `${13 * s}px monospace`; c.globalAlpha = seg(p, 0.3, 0.5); c.fillText("CHAPTER ONE", 120 * s, -190 * s); c.globalAlpha = 1;
      for (let i = 0; i < 9; i++) { const l = seg(p, 0.45 + i * 0.03, 0.6 + i * 0.03); c.globalAlpha = 0.55; c.fillRect((i < 3 ? 120 : 40) * s, -150 * s + i * 24 * s + (i >= 3 ? 30 * s : 0), (i < 3 ? 200 : 280) * s * l, 5 * s); }
      c.globalAlpha = 1;
      const cur = seg(p, 0.45, 1); if (Math.floor(t * 2.5) % 2) { c.fillStyle = A; c.fillRect(40 * s + 280 * s * cur, 120 * s, 3 * s, 20 * s); }
      c.restore();
    },
  },
  {
    label: "Digital business solutions", word: "SOLVE", accent: "#2F6FED",
    draw(c, w, h, p, t, A) {
      const s = Math.min(w, h) / 900, cx = w * 0.62, cy = h * 0.47;
      [80, 160, 240, 320].forEach((r, i) => { c.strokeStyle = "rgba(239,233,223,.15)"; c.beginPath(); c.arc(cx, cy, r * s * seg(p, i * 0.06, 0.3 + i * 0.06), 0, 7); c.stroke(); });
      c.save(); c.translate(cx, cy); c.rotate(t * 1.2);
      const g = c.createLinearGradient(0, 0, 320 * s, 0); g.addColorStop(0, "rgba(47,111,237,.6)"); g.addColorStop(1, "rgba(47,111,237,0)");
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 320 * s, -0.5, 0); c.closePath(); c.fill(); c.restore();
      const pts = [[0.4, 120], [2.1, 220], [3.6, 170], [5.1, 280], [1.3, 290]];
      pts.forEach(([a, r], i) => { const k = seg(p, 0.3 + i * 0.08, 0.45 + i * 0.08); c.fillStyle = i === 0 ? A : PAPER; c.globalAlpha = k; c.beginPath(); c.arc(cx + Math.cos(a) * r * s, cy + Math.sin(a) * r * s, (i === 0 ? 9 : 5) * s, 0, 7); c.fill(); });
      c.globalAlpha = 1;
      const items = ["Inbox triaged", "Report sent", "Leads researched", "SOP documented"];
      items.forEach((it, i) => {
        const k = seg(p, 0.45 + i * 0.08, 0.6 + i * 0.08); c.globalAlpha = k;
        const x = cx + 360 * s, y = cy - 120 * s + i * 62 * s;
        c.fillStyle = "rgba(239,233,223,.08)"; rr(c, x - 20 * s, y - 26 * s, 230 * s, 44 * s, 10 * s); c.fill();
        c.strokeStyle = A; c.lineWidth = 2.5 * s; c.beginPath(); c.moveTo(x - 6 * s, y - 4 * s); c.lineTo(x, y + 2 * s); c.lineTo(x + 12 * s, y - 12 * s); c.stroke();
        c.fillStyle = PAPER; c.font = `500 ${16 * s}px sans-serif`; c.fillText(it, x + 24 * s, y + 1 * s); c.globalAlpha = 1;
      });
    },
  },
];

export const SCENE_DURATION = 3.6;
