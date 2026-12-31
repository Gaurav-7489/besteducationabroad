import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";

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

/** Pill button: colour fills from the middle on hover, the arrow slides through, and it compresses on press. All CSS. */
export function Button({ children, href, onClick, variant = "dark", className, icon, type = "button", external, size = "md", disabled, mobileFull }: Props) {
  const s = styles[variant];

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
      <span aria-hidden className={clsx("absolute inset-0 origin-center scale-0 rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-110", s.fill)} />
      <span className={clsx("relative z-10 inline-flex items-center gap-2 transition-colors duration-300", s.hoverText)}>
        {children}
        {arrow}
      </span>
    </>
  );

  const cls = clsx(
    "group relative isolate inline-flex select-none items-center justify-center overflow-hidden rounded-full font-medium transition-transform duration-200 active:scale-95",
    size === "lg" ? "h-14 pl-7 pr-3 text-base" : "h-12 pl-5 pr-2.5 text-[15px]",
    icon === false && (size === "lg" ? "pr-7" : "pr-5"),
    s.base,
    disabled && "pointer-events-none opacity-60",
    mobileFull && "max-sm:w-full",
  );

  return (
    <div className={clsx("inline-block", mobileFull && "max-sm:block", className)}>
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
    </div>
  );
}
