import clsx from "clsx";

/** Settles into place as it scrolls on screen (see RouteScroll). Always visible, with or without JavaScript. */
export function Reveal({ children, className, delay, as: As = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "span" }) {
  return (
    <As data-reveal="" className={className} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </As>
  );
}

export function SplitHeading({ text, className, as: As = "h2" }: { text: string; className?: string; as?: "h1" | "h2" | "h3" }) {
  return <As data-reveal="" className={className}>{text}</As>;
}

export function Eyebrow({ children, className, dark }: { children: React.ReactNode; className?: string; dark?: boolean }) {
  return (
    <p className={clsx("text-xs font-medium uppercase tracking-[0.14em]", dark ? "text-white/60" : "text-muted", className)}>{children}</p>
  );
}
