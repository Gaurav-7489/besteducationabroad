"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { useRef, useState } from "react";
import { countryThemes } from "@/lib/countries";

type Variant = "dark" | "sun" | "light" | "outline" | "outline-light";

const styles: Record<Variant, { base: string; fill: string; hoverText: string }> = {
  dark: { base: "bg-ink text-paper", fill: "bg-sun", hoverText: "group-hover:text-ink" },
  sun: { base: "bg-sun text-ink", fill: "bg-ink", hoverText: "group-hover:text-paper" },
  light: { base: "bg-paper text-ink", fill: "bg-sun", hoverText: "group-hover:text-ink" },
  outline: { base: "bg-transparent text-ink ring-1 ring-inset ring-ink/20", fill: "bg-ink", hoverText: "group-hover:text-paper" },
  "outline-light": { base: "bg-transparent text-paper ring-1 ring-inset ring-white/25", fill: "bg-paper", hoverText: "group-hover:text-ink" },
};

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  icon?: React.ReactNode | false;
  type?: "button" | "submit";
  external?: boolean;
  size?: "md" | "lg";
  disabled?: boolean;
  /** Country this button leads to: tints the click feedback and the page transition. */
  country?: string;
};

/**
 * Magnetic pill button: drifts toward the cursor, fills from the entry point,
 * arrow slides through on hover, compresses on press.
 */
/** Click-feedback colour based on what the button does. */
function rippleFor(href: string | undefined, variant: Variant, country?: string) {
  if (country && countryThemes[country]) return countryThemes[country].primary;
  if (href?.includes("whatsapp") || href?.includes("wa.me")) return "#25D366";
  if (href?.startsWith("tel:")) return "#f2cf5b";
  if (href?.startsWith("mailto:")) return "#5fb46a";
  return variant === "sun" || variant === "light" ? "#ffffff" : "#f2cf5b";
}

export function Button({ children, href, onClick, variant = "dark", className, icon, type = "button", external, size = "md", disabled, country }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const s = styles[variant];
  const ripple = rippleFor(href, variant, country);
  const [ring, setRing] = useState(0);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const enter = (e: React.PointerEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setOrigin({ x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` });
  };
  const down = (e: React.PointerEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const id = Date.now();
    setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRipples((rs) => rs.filter((p) => p.id !== id)), 700);
    if (href?.startsWith("tel:")) setRing((r) => r + 1);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const arrow =
    icon === false ? null : (
      <motion.span
        key={ring}
        animate={ring ? { rotate: [0, -18, 16, -12, 8, 0] } : undefined}
        transition={{ duration: 0.5 }}
        className="relative ml-1 inline-flex size-7 items-center justify-center overflow-hidden rounded-full bg-current/10">
        {icon ?? (
          <>
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 group-hover:-translate-y-5" />
            <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
          </>
        )}
      </motion.span>
    );

  const inner = (
    <>
      <AnimatePresence>
        {ripples.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute z-20 size-[260px] rounded-full mix-blend-screen"
            style={{ left: p.x - 130, top: p.y - 130, background: `radial-gradient(circle, ${ripple} 0%, ${ripple}00 70%)` }}
          />
        ))}
      </AnimatePresence>
      <span
        aria-hidden
        className={clsx("absolute size-[300%] scale-0 rounded-full transition-transform duration-[650ms] ease-out-expo group-hover:scale-100", s.fill)}
        style={{ left: origin.x, top: origin.y, translate: "-50% -50%" }}
      />
      <span className={clsx("relative z-10 inline-flex items-center gap-2 transition-colors duration-300", s.hoverText)}>
        {children}
        {arrow}
      </span>
    </>
  );

  const cls = clsx(
    "group relative isolate inline-flex select-none items-center justify-center overflow-hidden rounded-full font-medium",
    size === "lg" ? "h-14 pl-7 pr-3 text-[15px]" : "h-12 pl-5 pr-2.5 text-sm",
    icon === false && (size === "lg" ? "pr-7" : "pr-5"),
    s.base,
    disabled && "pointer-events-none opacity-60",
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerDown={down}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={clsx("inline-block", className)}
    >
      {href ? (
        external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") ? (
          <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" data-country={country}>
            {inner}
          </a>
        ) : (
          <Link href={href} className={cls} data-country={country}>
            {inner}
          </Link>
        )
      ) : (
        <button type={type} onClick={onClick} className={cls} disabled={disabled}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
