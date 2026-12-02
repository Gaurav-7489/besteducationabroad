/** Seconds to hold hero animations so they start as the intro preloader lifts. */
export function introDelay() {
  if (typeof document === "undefined") return 0;
  return document.documentElement.dataset.intro === "done" ? 0 : 1.45;
}
