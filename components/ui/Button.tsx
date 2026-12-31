"use client";

import Link from "next/link";
import { AnimatePresence, useMotionValue, useSpring } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { useRef, useState } from "react";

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
  /** Stretch to the full width of its column on phones. */
  mobileFull?: boolean;
};

/**
 * Magnetic pill button: drifts toward the cursor, fills from the entry point,
 * arrow slides through on hover, compresses on press.
 */
export function Button({ children, href, onClick, variant = "dark", className, icon, type = "button", external, size = "md", disabled, mobileFull }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });
  const [origin, setOrigin] = useState({ x: "50%", y: "50%" });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const s = styles[variant];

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
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const arrow =
    icon === false ? null : (
      <span className="relative ml-1 inline-flex size-7 items-center justify-center overflow-hidden rounded-full bg-current/10">
        {icon ?? (
          <>
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-5 group-hover:-translate-y-5" />
            <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
          </>
        )}
      </span>
    );

  const inner = (
    <>
      <AnimatePresence>
        {ripples.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 1, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute z-20 size-[260px] rounded-full bg-white"
            style={{ left: p.x - 130, top: p.y - 130 }}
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
    size === "lg" ? "h-14 pl-7 pr-3 text-base" : "h-12 pl-5 pr-2.5 text-[15px]",
    icon === false && (size === "lg" ? "pr-7" : "pr-5"),
    s.base,
    disabled && "pointer-events-none opacity-60",
    mobileFull && "max-sm:w-full",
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
      className={clsx("inline-block", mobileFull && "max-sm:block", className)}
    >
      {href ? (
        external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") ? (
          <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            {inner}
          </a>
        ) : (
          <Link href={href} className={cls}>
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
