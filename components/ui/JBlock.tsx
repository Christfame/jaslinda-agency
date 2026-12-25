import { useId } from "react";

/**
 * Original chunky 3D block letter "J" — Jaslinda's mark.
 * Electric-blue front face, acid-lime top/side faces, deep navy
 * depth facets and soft shadow. Pure SVG polygons, scales to any
 * size. Decorative by default; pass `title` to expose it to
 * assistive tech.
 */
export default function JBlock({ className = "", title }: { className?: string; title?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradId = `jblock-front-${uid}`;
  const clipId = `jblock-clip-${uid}`;
  const blurId = `jblock-shadow-${uid}`;

  // Front silhouette: top bar, right stem, bottom hook.
  const front =
    "M56 36 H188 V188 Q188 236 140 248 Q84 258 56 208 V160 H104 V196 Q104 210 122 208 Q140 206 140 188 V84 H56 Z";

  return (
    <svg
      viewBox="42 -2 200 288"
      preserveAspectRatio="xMidYMid meet"
      className={`block ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="#2e5cff" />
          <stop offset="0.55" stopColor="#2451e6" />
          <stop offset="1" stopColor="#1b3fb8" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d={front} />
        </clipPath>
        <filter id={blurId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Soft drop shadow */}
      <path d={front} transform="translate(10 16)" fill="#0a1c38" opacity="0.16" filter={`url(#${blurId})`} />

      {/* Depth facets (extrusion runs up-right) */}
      {/* Lime top face of the bar */}
      <polygon points="56,36 188,36 218,10 86,10" fill="#c8e64a" />
      {/* Lime side face of the stem (deeper shade) */}
      <polygon points="188,36 218,10 218,162 188,188" fill="#9dbe35" />
      {/* Hook arm: lime top face + navy inner face in the counter */}
      <polygon points="56,160 104,160 134,134 86,134" fill="#9dbe35" />
      <path
        d="M104 160 V196 Q104 210 122 208 Q140 206 140 188 L170 162 Q170 180 152 182 Q134 184 134 170 V134 Z"
        fill="#12294d"
      />
      {/* Navy underside of the hook curve */}
      <path
        d="M188 188 Q188 236 140 248 Q84 258 56 208 L86 182 Q114 232 170 222 Q218 210 218 162 Z"
        fill="#12294d"
      />

      {/* Blue front face */}
      <path d={front} fill={`url(#${gradId})`} />
      {/* Front-face shading facets, clipped to the silhouette */}
      <g clipPath={`url(#${clipId})`}>
        {/* Stem highlight */}
        <polygon points="140,84 162,84 162,248 140,248" fill="#ffffff" opacity="0.10" />
        {/* Hook shade */}
        <polygon points="40,216 204,182 204,272 40,272" fill="#0a1c38" opacity="0.12" />
      </g>
    </svg>
  );
}
