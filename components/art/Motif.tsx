import type { Motif as MotifKind } from "@/lib/types";

/** Deterministic generative SVG motif per department. Server-rendered, CSS-animated.
 * Monochrome-safe: caller accent/fg hues are ignored — only the lightness of
 * `fg` is read, so the motif renders black/grey on light grounds and
 * white/grey on dark grounds. One typeface (Archivo) for its labels. */
function rng(seed: number) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

export default function Motif({ motif, accent: _accent, fg: fgHint, className = "" }: { motif: MotifKind; accent: string; fg: string; className?: string }) {
  const r = rng(motif.length * 977 + motif.charCodeAt(0));
  // Light hint (dark ground) -> white/grey; otherwise black/grey.
  const hex = fgHint.replace("#", "");
  const lum = hex.length >= 6 ? (parseInt(hex.slice(0, 2), 16) * 299 + parseInt(hex.slice(2, 4), 16) * 587 + parseInt(hex.slice(4, 6), 16) * 114) / 1000 : 0;
  const fg = lum > 160 ? "#FFFFFF" : "#111111";
  const accent = lum > 160 ? "#A3A3A3" : "#737373";
  const line = { stroke: fg, strokeOpacity: 0.28, fill: "none", strokeWidth: 1 } as const;
  let body: React.ReactNode = null;

  switch (motif) {
    case "grid":
      body = (
        <>
          {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={i * 40} y1={0} x2={i * 40} y2={400} {...line} strokeOpacity={0.12} />)}
          {Array.from({ length: 11 }, (_, i) => <line key={`h${i}`} x1={0} y1={i * 40} x2={400} y2={i * 40} {...line} strokeOpacity={0.12} />)}
          <g className="anim-float">
            <rect x={60} y={70} width={280} height={200} rx={6} {...line} strokeOpacity={0.6} />
            <line x1={60} y1={94} x2={340} y2={94} {...line} strokeOpacity={0.6} />
            {[0, 1, 2].map((i) => <circle key={i} cx={74 + i * 12} cy={82} r={3} fill={i === 0 ? accent : fg} fillOpacity={i === 0 ? 1 : 0.4} />)}
            <rect x={80} y={116} width={150} height={22} fill={fg} fillOpacity={0.85} />
            <rect x={80} y={146} width={110} height={8} fill={fg} fillOpacity={0.3} />
            <rect x={80} y={162} width={130} height={8} fill={fg} fillOpacity={0.3} />
            <rect x={80} y={190} width={70} height={24} rx={12} fill={accent} />
            <rect x={250} y={116} width={70} height={130} fill={accent} fillOpacity={0.18} stroke={accent} />
          </g>
          <g className="anim-float" style={{ animationDelay: "-3s" }}>
            <rect x={250} y={230} width={90} height={140} rx={12} fill="none" stroke={accent} strokeWidth={1.5} />
            <rect x={262} y={250} width={66} height={30} fill={accent} fillOpacity={0.4} />
            <rect x={262} y={290} width={50} height={6} fill={fg} fillOpacity={0.4} />
            <rect x={262} y={302} width={40} height={6} fill={fg} fillOpacity={0.4} />
          </g>
        </>
      );
      break;
    case "network": {
      const nodes = Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + r() * 0.4;
        const rad = 90 + r() * 90;
        return { x: 200 + Math.cos(a) * rad, y: 200 + Math.sin(a) * rad };
      });
      body = (
        <>
          {nodes.map((n, i) => nodes.slice(i + 1).filter(() => r() > 0.78).map((m, j) => (
            <line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} {...line} strokeDasharray="400" strokeDashoffset="400" style={{ animation: `dash 3s ${i * 0.15}s ease forwards` }} />
          )))}
          {nodes.map((n, i) => <line key={`c${i}`} x1={200} y1={200} x2={n.x} y2={n.y} stroke={accent} strokeOpacity={0.25} />)}
          {nodes.map((n, i) => <circle key={`n${i}`} cx={n.x} cy={n.y} r={i % 4 === 0 ? 6 : 3.5} fill={i % 4 === 0 ? accent : fg} className="anim-pulse" style={{ animationDelay: `${i * 0.2}s` }} />)}
          <circle cx={200} cy={200} r={26} fill="none" stroke={accent} strokeWidth={1.5} />
          <circle cx={200} cy={200} r={10} fill={accent} />
          <circle cx={200} cy={200} r={60} {...line} strokeDasharray="2 6" className="anim-spin" />
        </>
      );
      break;
    }
    case "film":
      body = (
        <>
          <g transform="rotate(-12 200 200)">
            <rect x={-40} y={120} width={480} height={160} fill={fg} fillOpacity={0.07} />
            {Array.from({ length: 16 }, (_, i) => <rect key={`t${i}`} x={-36 + i * 30} y={128} width={14} height={10} rx={2} fill={fg} fillOpacity={0.35} />)}
            {Array.from({ length: 16 }, (_, i) => <rect key={`b${i}`} x={-36 + i * 30} y={262} width={14} height={10} rx={2} fill={fg} fillOpacity={0.35} />)}
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-20 + i * 120} y={148} width={108} height={104} fill={i === 1 ? accent : fg} fillOpacity={i === 1 ? 0.85 : 0.12} />)}
            <polygon points="132,180 132,220 166,200" fill={fg} />
          </g>
          <text x={24} y={370} fill={fg} fillOpacity={0.6} fontFamily="var(--font-archivo), system-ui, sans-serif" fontWeight={700} fontSize={13}>REC ● 00:00:12:08</text>
          <circle cx={360} cy={40} r={6} fill={accent} className="anim-blink" />
        </>
      );
      break;
    case "glyph":
      body = (
        <>
          <circle cx={150} cy={150} r={100} fill={accent} />
          <rect x={200} y={200} width={150} height={150} fill={fg} />
          <path d="M200 200 A150 150 0 0 1 350 350 L200 350 Z" fill={accent} fillOpacity={0.9} />
          <circle cx={200} cy={200} r={170} {...line} strokeDasharray="1 7" className="anim-spin" />
          <text x={34} y={370} fill={fg} fontFamily="var(--font-archivo), system-ui, sans-serif" fontWeight={800} fontSize={40}>Aa</text>
          {["#111111", accent, "#FFFFFF", "#D4D4D4"].map((c, i) => <rect key={c + i} x={280 + i * 22} y={30} width={18} height={18} fill={c} stroke={fg} strokeOpacity={0.3} />)}
        </>
      );
      break;
    case "orbit":
      body = (
        <>
          {[60, 100, 140, 180].map((rr, i) => (
            <g key={rr} className="anim-spin" style={{ animationDuration: `${18 + i * 10}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
              <ellipse cx={200} cy={200} rx={rr} ry={rr * 0.92} {...line} />
              <circle cx={200 + rr} cy={200} r={i === 1 ? 10 : 5} fill={i === 1 ? accent : fg} />
              <rect x={200 - rr - 14} y={186} width={28} height={28} rx={6} fill={accent} fillOpacity={0.15} stroke={accent} />
            </g>
          ))}
          <circle cx={200} cy={200} r={30} fill={accent} />
          <path d="M190 200 l8 8 l14 -16" stroke={fg === "#111111" ? "#FFFFFF" : "#000000"} strokeWidth={3} fill="none" />
        </>
      );
      break;
    case "tiles":
      body = (
        <>
          {Array.from({ length: 9 }, (_, i) => {
            const x = 40 + (i % 3) * 112, y = 40 + Math.floor(i / 3) * 112;
            return (
              <g key={i} className={i === 4 ? "anim-float" : ""}>
                <rect x={x} y={y} width={96} height={96} rx={10} fill={i === 4 ? accent : fg} fillOpacity={i === 4 ? 1 : 0.08} stroke={fg} strokeOpacity={0.2} />
                <ellipse cx={x + 48} cy={y + 52} rx={18 + (i % 3) * 3} ry={24} fill={i === 4 ? "#fff" : fg} fillOpacity={i === 4 ? 0.85 : 0.25} />
                <rect x={x + 10} y={y + 82} width={40} height={5} fill={fg} fillOpacity={0.35} />
              </g>
            );
          })}
        </>
      );
      break;
    case "pages":
      body = (
        <>
          <path d="M200 90 C150 70 80 70 40 90 L40 330 C80 310 150 310 200 330 Z" fill={fg} fillOpacity={0.06} stroke={fg} strokeOpacity={0.35} />
          <path d="M200 90 C250 70 320 70 360 90 L360 330 C320 310 250 310 200 330 Z" fill={fg} fillOpacity={0.06} stroke={fg} strokeOpacity={0.35} />
          {Array.from({ length: 12 }, (_, i) => <line key={`l${i}`} x1={62} y1={120 + i * 16} x2={i === 11 ? 120 : 180} y2={120 + i * 16 - 2} stroke={fg} strokeOpacity={0.3} strokeDasharray="200" strokeDashoffset="200" style={{ animation: `dash 1.4s ${i * 0.12}s ease forwards` }} />)}
          <text x={222} y={160} fill={accent} fontFamily="var(--font-archivo), system-ui, sans-serif" fontWeight={800} fontSize={64}>O</text>
          {Array.from({ length: 9 }, (_, i) => <line key={`r${i}`} x1={i < 3 ? 262 : 222} y1={124 + i * 18 + (i >= 3 ? 30 : 0)} x2={340} y2={124 + i * 18 + (i >= 3 ? 30 : 0)} stroke={fg} strokeOpacity={0.3} />)}
          <line x1={200} y1={90} x2={200} y2={330} stroke={accent} />
        </>
      );
      break;
    case "contours":
      body = (
        <>
          {Array.from({ length: 11 }, (_, k) => {
            const pts = Array.from({ length: 48 }, (_, i) => {
              const a = (i / 48) * Math.PI * 2;
              const rad = 20 + k * 17 + Math.sin(a * 3 + k * 0.6) * (6 + k * 1.2) + Math.cos(a * 5) * 4;
              return `${(230 + Math.cos(a) * rad * 1.15).toFixed(1)},${(190 + Math.sin(a) * rad).toFixed(1)}`;
            });
            return <polygon key={k} points={pts.join(" ")} fill="none" stroke={k === 4 ? accent : fg} strokeOpacity={k === 4 ? 0.9 : 0.25} />;
          })}
          <circle cx={230} cy={190} r={5} fill={accent} />
          <path d="M60 340 Q 140 300 200 320 T 330 280" stroke={accent} strokeDasharray="4 6" fill="none" />
          <circle cx={60} cy={340} r={4} fill={fg} />
        </>
      );
      break;
    case "calendar":
      body = (
        <>
          <rect x={50} y={60} width={300} height={280} rx={14} {...line} strokeOpacity={0.4} />
          <line x1={50} y1={100} x2={350} y2={100} {...line} strokeOpacity={0.4} />
          {Array.from({ length: 35 }, (_, i) => {
            const x = 64 + (i % 7) * 40, y = 112 + Math.floor(i / 7) * 44;
            const done = [2, 3, 8, 9, 10, 15, 17, 22].includes(i);
            const now = i === 23;
            return (
              <g key={i}>
                <rect x={x} y={y} width={32} height={36} rx={6} fill={now ? accent : fg} fillOpacity={now ? 1 : done ? 0.16 : 0.04} />
                {done && <path d={`M${x + 9} ${y + 18} l5 5 l9 -10`} stroke={accent} strokeWidth={2} fill="none" />}
              </g>
            );
          })}
          <circle cx={330} cy={80} r={4} fill={accent} className="anim-pulse" />
        </>
      );
      break;
    case "radar":
      body = (
        <>
          {[40, 80, 120, 160].map((rr) => <circle key={rr} cx={200} cy={200} r={rr} {...line} />)}
          <line x1={40} y1={200} x2={360} y2={200} {...line} /><line x1={200} y1={40} x2={200} y2={360} {...line} />
          <g className="anim-spin" style={{ animationDuration: "6s" }}>
            <path d="M200 200 L200 40 A160 160 0 0 1 338 120 Z" fill={accent} fillOpacity={0.18} />
            <line x1={200} y1={200} x2={200} y2={40} stroke={accent} strokeWidth={1.5} />
          </g>
          {[[260, 130], [150, 270], [300, 250], [120, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 0 ? 7 : 4} fill={i === 0 ? accent : fg} className="anim-pulse" style={{ animationDelay: `${i * 0.5}s` }} />)}
          <text x={268} y={124} fill={fg} fillOpacity={0.6} fontFamily="var(--font-archivo), system-ui, sans-serif" fontWeight={700} fontSize={11}>#1</text>
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      {body}
    </svg>
  );
}
