// ─── New Year 2027 greeting: the one on/off switch ─────────────────────────
//
// Controls the homepage top bar, the greeting card AND the fireworks.
//
//   >>> To turn everything off, change true to false: <<<
export const ENABLED = true;
//
// It also turns itself off once January 7, 2027 is over in US Central time
// (midnight CST = 06:00 UTC), whatever time zone the visitor is in.
export const HIDE_AFTER = new Date('2027-01-08T00:00:00-06:00');
//
// Preview: add ?newyear to the homepage URL to see the greeting at any time
// and replay the fireworks on every page load.
//
// To retire it for good: delete this folder (src/holiday) and remove the
// lines that use it in src/App.jsx and src/pages/Home.jsx.

export function isPreview() {
  return new URLSearchParams(window.location.search).has('newyear');
}

export function newYearActive() {
  return isPreview() || (ENABLED && Date.now() < HIDE_AFTER.getTime());
}
