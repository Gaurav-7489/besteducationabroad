/**
 * Each page fades up as it arrives. Plain CSS (see .page-in in globals.css) so
 * it runs on the compositor and never waits for JavaScript: the page is
 * visible as soon as the HTML is, even on a slow phone.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
