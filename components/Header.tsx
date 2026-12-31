"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Compass, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { contact, findOut, forUniversities, nav } from "@/lib/nav";
import { useScrollLock } from "@/lib/scrollLock";
import { EnquiryButton } from "./smartconnect/EnquiryButton";
import LanguageSwitcher from "./LanguageSwitcher";
import SoundToggle from "./SoundToggle";
import { Socials } from "./Socials";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const isOpen = useRef(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // React ignores a set to the same value, so this only re-renders when something flips.
      setScrolled(y > 40);
      if (Math.abs(y - last) > 4) {
        setHidden(y > 400 && y > last && !isOpen.current);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    isOpen.current = open;
  }, [open]);
  useScrollLock(open);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Utility bar */}
      <div className={clsx("hidden border-b border-line text-sm text-muted lg:block", pathname === "/" ? "bg-[#e5e5e5]" : "bg-paper")}>
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="inline-flex h-10 items-center gap-1.5 transition-colors hover:text-ink">
              <Phone className="size-3.5" /> {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="inline-flex h-10 items-center gap-1.5 transition-colors hover:text-ink">
              <Mail className="size-3.5" /> {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Link href={forUniversities.href} className="inline-flex h-10 items-center transition-colors hover:text-ink">{forUniversities.label}</Link>
            <span aria-hidden>·</span>
            <span>MSME Certified · Gurugram, India</span>
            <Socials size="size-5" />
          </div>
        </div>
      </div>

      <header className={clsx("sticky top-0 z-40 px-3 pt-3 transition-transform duration-500 ease-out-expo", hidden && "-translate-y-[110px]")}>
        <div
          className={clsx(
            "mx-auto flex h-[72px] max-w-[1320px] items-center justify-between rounded-full pl-2 pr-2 transition-[background-color,box-shadow] duration-500 ease-out-expo",
            scrolled || open ? "bg-paper/95 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] ring-1 ring-line" : "bg-transparent",
          )}
        >
          <Link href="/" className="flex items-center gap-3 rounded-full pr-3" aria-label="Best Education Abroad home">
            <span className="relative block size-12 overflow-hidden rounded-full bg-ink">
              <Image src="/images/logo.webp" alt="" fill unoptimized priority className="object-cover" />
            </span>
            <span className="hidden leading-tight sm:block lg:hidden xl:block">
              <span className="block whitespace-nowrap font-display text-lg font-bold">Best Education Abroad</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx("relative whitespace-nowrap rounded-full px-3 py-2 text-base font-medium transition-colors xl:px-3.5 min-[1360px]:px-4", isActive(item.href) ? "text-ink" : "text-ink/65 hover:bg-ink/[0.06] hover:text-ink")}
              >
                <span className="relative">{item.label}</span>
                {isActive(item.href) && (
                  <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-sun-deep" />
                )}
              </Link>
            ))}
            <Link
              href={findOut.href}
              aria-current={isActive(findOut.href) ? "page" : undefined}
              className="ml-1.5 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-sun px-4 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <Compass className="size-4" /> {findOut.label}
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <SoundToggle />
            <LanguageSwitcher />
            <span className="hidden md:block">
              <EnquiryButton enquiry={{ kind: "assessment" }} className="whitespace-nowrap">Free assessment</EnquiryButton>
            </span>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="relative inline-flex size-12 items-center justify-center rounded-full bg-ink text-paper lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={clsx("absolute left-0 top-[5px] h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[5px]")} />
                <span className={clsx("absolute left-0 top-[5px] h-0.5 w-5 rounded bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[5px]")} />
              </span>
            </button>
          </div>
        </div>

          {open && (
            // Full-width sheet filling the rest of the screen. Sizes scale with the screen
            // height (dvh) so everything fits without scrolling, even on short phones.
            <div className="menu-in -mx-3 mt-2 flex h-[calc(100dvh-5.75rem)] flex-col overflow-y-auto overscroll-contain rounded-t-[28px] bg-ink text-paper lg:hidden"
            >
              <nav className="flex flex-1 flex-col justify-between px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[clamp(0.5rem,2dvh,1.5rem)] sm:px-10">
                <div>
                  <Link href={findOut.href} className="mb-1 flex items-center justify-between rounded-2xl bg-sun px-4 py-[clamp(0.55rem,1.8dvh,1rem)] font-display text-[clamp(1.35rem,4.1dvh,2.1rem)] font-bold leading-tight text-ink">
                    <span className="inline-flex items-center gap-3"><Compass className="size-6" /> {findOut.label}</span>
                    <ArrowUpRight className="size-5" />
                  </Link>
                  {[...nav, forUniversities].map((item, i) => (
                    <div key={item.href} className="rise-in" style={{ animationDelay: `${0.04 + i * 0.035}s` }}>
                      <Link
                        href={item.href}
                        className={clsx(
                          "flex items-center justify-between border-b border-white/10 py-[clamp(0.55rem,1.9dvh,1.1rem)] font-display text-[clamp(1.35rem,4.1dvh,2.1rem)] leading-tight",
                          isActive(item.href) ? "text-sun" : "text-paper",
                        )}
                      >
                        {item.label}
                        <ArrowUpRight className="size-5 opacity-40" />
                      </Link>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-col text-[15px] text-white/70"
                >
                  <a href={contact.phoneHref} className="inline-flex min-h-10 items-center">{contact.phoneDisplay}</a>
                  <a href={`mailto:${contact.email}`} className="inline-flex min-h-10 items-center break-all">{contact.email}</a>
                  <Socials className="-ml-2 text-paper" />
                </div>
              </nav>
            </div>
          )}
      </header>
    </>
  );
}
