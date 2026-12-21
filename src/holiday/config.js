// ─── Christmas 2026 greeting: the one switch ───────────────────────────────
//
// Controls BOTH the homepage announcement bar and the greeting section.
//   • Set ENABLED = false to turn everything off immediately.
//   • Otherwise it hides itself automatically once SHOW_UNTIL has passed
//     (the end of Jan 6, 2027, in the visitor's local time).
//   • Add ?christmas to the URL to preview it at any time of year.
//
// To retire it for good: delete this folder (src/holiday) and remove the
// two lines that import from it in src/App.jsx and src/pages/Home.jsx.
export const ENABLED = true;
export const SHOW_UNTIL = new Date(2027, 0, 7, 0, 0, 0); // hidden from Jan 7, 2027

export function christmasActive(now = new Date()) {
  if (typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).has('christmas')) return true;
  return ENABLED && now < SHOW_UNTIL;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia &&
         window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
