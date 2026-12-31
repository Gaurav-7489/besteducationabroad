"use client";

import { ArrowUp, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { contact } from "@/lib/nav";
import { pageTopic } from "@/lib/smartconnect/context";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "./icons";

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  // Phones: the floating buttons (and the assistant launcher) slip away while
  // you scroll down so they don't cover what you're reading, and come back as
  // soon as you scroll up. A class on <html>, so scrolling never re-renders React.
  const turn = useRef({ y: 0, away: false });
  useEffect(() => {
    const onScroll = () => {
      const v = window.scrollY;
    setShow(v > 600);
    const t = turn.current;
    const away = v > 120 && (t.away ? v >= t.y - 12 : v > t.y + 12);
    if (away === t.away) {
      // keep the reference point at the turning point of each direction
      if (away ? v > t.y : v < t.y) t.y = v;
      return;
    }
    t.away = away;
    t.y = v;
    document.documentElement.classList.toggle("floating-away", away);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("floating-away");
    };
  }, []);

  return (
    <div data-floating className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-5 md:right-5 md:gap-3">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={clsx("hidden size-11 items-center justify-center rounded-full bg-paper text-ink shadow-lg ring-1 ring-line transition duration-300 hover:-translate-y-0.5 active:scale-90 md:inline-flex", !show && "invisible scale-50 opacity-0")}
      >
        <ArrowUp className="size-4" />
      </button>
      <a
        href={contact.phoneHref}
        aria-label="Call us"
        className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-paper shadow-lg md:hidden"
      >
        <Phone className="size-5" />
      </a>
      <a
        href={whatsappHello(pageTopic(pathname))}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative transition-transform duration-300 hover:scale-105 active:scale-95 inline-flex size-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-white md:size-auto md:h-14 md:px-4 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)]"
      >
        <WhatsappIcon className="size-6" />
        <span className="hidden max-w-0 overflow-hidden md:inline whitespace-nowrap text-sm font-medium transition-all duration-500 ease-out-expo group-hover:max-w-40">Chat with us</span>
      </a>
    </div>
  );
}
