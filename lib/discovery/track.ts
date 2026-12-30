export type DiscoveryEvent =
  | "Find Out opened" | "Discovery started" | "University shortlisted" | "Programme viewed" | "Eligibility completed"
  | "Budget calculated" | "Comparison opened" | "Roadmap generated" | "Counselling requested";

declare global {
  interface Window {
    dataLayer?: unknown[];
    va?: (event: "event", props: { name: string; data?: Record<string, string> }) => void;
  }
}

/**
 * Reports an anonymous event to whichever analytics the site has: Google Tag
 * Manager's dataLayer or Vercel Web Analytics. With neither, nothing is sent.
 * Pass page facts only (a university's slug), never what the student typed.
 */
export function track(event: DiscoveryEvent, data?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...data });
  window.va?.("event", { name: event, data });
  window.dispatchEvent(new CustomEvent("bea:track", { detail: { event, ...data } }));
}
