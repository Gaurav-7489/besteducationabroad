/**
 * Fallback page change for browsers without View Transitions (see .page-in in
 * globals.css). Everywhere else PageTransition fades between the pages.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
