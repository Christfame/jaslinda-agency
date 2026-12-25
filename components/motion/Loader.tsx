"use client";

/**
 * Stage 1 conversion fix: no opening loader.
 * Content and navigation must be usable in the first frame; a wordmark
 * animation is not worth delaying the offer. Kept as a no-op component so
 * the layout import stays stable if a non-blocking brand moment returns.
 */
export default function Loader() {
  return null;
}
