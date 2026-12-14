import type { Theme } from "./types";
/** CSS variables that switch a section into a department's colour environment. */
export const themeVars = (t: Theme) =>
  ({ ["--bg" as string]: t.bg, ["--fg" as string]: t.fg, ["--accent" as string]: t.accent, background: t.bg, color: t.fg, colorScheme: isLight(t.bg) ? "light" : "dark" }) as React.CSSProperties;

export function isLight(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}
