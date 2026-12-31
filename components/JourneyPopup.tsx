"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScrollLock } from "@/lib/scrollLock";
import { usePathname } from "next/navigation";
import EnquiryForm from "./forms/EnquiryForm";
import { useDialog } from "./ui/useDialog";

/** The current site's "Start your study abroad journey" popup, shown once per session after the visitor scrolls into a page. */
export default function JourneyPopup() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useScrollLock(open);

  // Show once per session, only after the visitor has scrolled a good way into
  // a page and then paused (never mid-scroll, never on the contact page, Find Out
  // or a university page, and
  // never on top of another open overlay).
  useEffect(() => {
    if (sessionStorage.getItem("bea-popup") || pathname.startsWith("/contact-us") || pathname.startsWith("/find-out") || pathname.startsWith("/universities")) return;
    let pause = 0;
    const check = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const target = Math.min(max * 0.45, window.innerHeight * 2.5);
      if (window.scrollY < target) return;
      clearTimeout(pause);
      pause = window.setTimeout(() => {
        if (sessionStorage.getItem("bea-popup")) return;
        if (document.documentElement.classList.contains("scroll-locked")) return; // another popup/menu is open
        sessionStorage.setItem("bea-popup", "1");
        setOpen(true);
        window.removeEventListener("scroll", check);
      }, 700);
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      clearTimeout(pause);
      window.removeEventListener("scroll", check);
    };
  }, [pathname]);

  const close = () => setOpen(false);
  useDialog(panel, open, close);

  if (!open) return null;
  return (
        <div className="fade-in fixed inset-0 z-50 flex items-end justify-center p-3 sm:items-center">
          <button tabIndex={-1} aria-label="Close" onClick={close} className="absolute inset-0 bg-ink/60" />
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal
            aria-labelledby="popup-title"
            className="sheet-in relative grid max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-[28px] bg-paper shadow-2xl outline-none sm:grid-cols-2"
          >
            <div className="relative hidden min-h-80 sm:block">
              <Image src="/images/counselling.webp" alt="Student in a counselling session" fill sizes="400px" className="object-cover" />
            </div>
            <div className="p-6 pt-8 sm:p-10">
              <button onClick={close} aria-label="Close popup" className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full transition hover:rotate-90 hover:bg-ink/5">
                <X className="size-5" />
              </button>
              <span className="text-xs uppercase tracking-[0.18em] text-muted">Free profile assessment</span>
              <h2 id="popup-title" className="mt-3 pr-8 text-2xl font-bold leading-tight sm:text-3xl">
                Start your study abroad journey
              </h2>
              <p className="mt-3 text-sm text-muted">Tell BEA where you want to study and a counsellor can help you shortlist programmes that match your profile.</p>
              <div className="mt-6">
                <EnquiryForm only={["name", "email", "phone", "country"]} />
              </div>
            </div>
          </div>
        </div>
  );
}
