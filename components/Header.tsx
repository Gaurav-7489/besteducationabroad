"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import clsx from "clsx";
import { contact, nav, socials } from "@/lib/site";
import { Button } from "./ui/Button";
import LanguageSwitcher from "./LanguageSwitcher";
import SoundToggle from "./SoundToggle";
import { FacebookIcon, InstagramIcon, WhatsappIcon, YoutubeIcon } from "./icons";

export function Socials({ className, size = "size-4" }: { className?: string; size?: string }) {
  const items = [
    { href: socials.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: socials.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
    { href: socials.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: socials.youtube, label: "YouTube", Icon: YoutubeIcon },
  ];
  return (
    <div className={clsx("flex items-center gap-1", className)}>
      {items.map(({ href, label, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          whileHover={{ y: -2, scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          className="inline-flex size-9 items-center justify-center rounded-full transition-colors hover:bg-current/10"
        >
          <Icon className={size} />
        </motion.a>
      ))}
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(v > 40);
    setHidden(v > 400 && v > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  const lenis = useLenis();
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  // On the home page the header floats over the full-bleed hero photo until you scroll.
  const light = pathname === "/" && !scrolled && !open;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Utility bar */}
      <div
        className={clsx(
          "relative z-50 hidden border-b text-[13px] md:block",
          pathname === "/" ? "border-white/15 bg-transparent text-white/80" : "border-line bg-paper text-muted",
        )}
      >
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="inline-flex items-center gap-1.5 transition-colors hover:opacity-70">
              <Phone className="size-3.5" /> {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:opacity-70">
              <Mail className="size-3.5" /> {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span>MSME Certified · Gurugram, India</span>
            <Socials size="size-3.5" />
          </div>
        </div>
      </div>

      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="sticky top-0 z-40 px-3 pt-3"
      >
        <div
          className={clsx(
            "mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full pl-2 pr-2 transition-all duration-500 ease-out-expo",
            scrolled || open ? "bg-paper/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] ring-1 ring-line backdrop-blur-xl" : "bg-transparent",
          )}
        >
          <Link href="/" className="flex items-center gap-3 rounded-full pr-3" aria-label="Best Education Abroad home">
            <motion.span className="relative block size-12 overflow-hidden rounded-full bg-ink">
              <Image src="/images/logo-sm.png" alt="" fill unoptimized priority className="object-cover" />
            </motion.span>
            <span className={clsx("hidden leading-tight transition-colors sm:block", light && "text-white")}>
              <span className="block font-display text-[15px] font-semibold">Best Education Abroad</span>
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                className={clsx(
                  "relative px-4 py-2 text-sm transition-colors",
                  light ? (isActive(item.href) ? "text-white" : "text-white/75 hover:text-white") : isActive(item.href) ? "text-ink" : "text-ink/65 hover:text-ink",
                )}
              >
                {hovered === item.href && (
                  <motion.span layoutId="nav-hover" className={clsx("absolute inset-0 rounded-full", light ? "bg-white/15" : "bg-ink/[0.06]")} transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{item.label}</span>
                {isActive(item.href) && (
                  <motion.span layoutId="nav-active" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sun-deep" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <SoundToggle light={light} />
            <LanguageSwitcher dark={light} />
            <span className="hidden md:block">
              <Button href="/contact-us" variant={light ? "sun" : "dark"}>
                Free assessment
              </Button>
            </span>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={clsx("relative inline-flex size-12 items-center justify-center rounded-full lg:hidden", light ? "bg-white text-ink" : "bg-ink text-paper")}
            >
              <span className="relative block h-3 w-5">
                <motion.span animate={open ? { rotate: 45, top: 5 } : { rotate: 0, top: 0 }} className="absolute left-0 h-0.5 w-5 rounded bg-current" />
                <motion.span animate={open ? { rotate: -45, top: 5 } : { rotate: 0, top: 10 }} className="absolute left-0 h-0.5 w-5 rounded bg-current" />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ clipPath: "inset(0 0 100% 0 round 32px)" }}
              animate={{ clipPath: "inset(0 0 0% 0 round 32px)" }}
              exit={{ clipPath: "inset(0 0 100% 0 round 32px)" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-[32px] bg-ink text-paper lg:hidden"
            >
              <nav className="flex flex-col p-6">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={item.href}
                      className={clsx(
                        "flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl",
                        isActive(item.href) ? "text-sun" : "text-paper",
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-6 flex flex-col gap-3 text-sm text-white/70">
                  <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  <Socials className="-ml-2 text-paper" />
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
