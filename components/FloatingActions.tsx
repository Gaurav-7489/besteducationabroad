"use client";

import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowUp, Phone } from "lucide-react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/nav";
import { pageTopic } from "@/lib/smartconnect/context";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "./icons";

export default function FloatingActions() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const lenis = useLenis();
  const pathname = usePathname();
  // Phones: the floating buttons (and the assistant launcher) slip away while
  // you scroll down so they don't cover what you're reading, and come back as
  // soon as you scroll up. A class on <html>, so scrolling never re-renders React.
  const turn = useRef({ y: 0, away: false });
  useMotionValueEvent(scrollY, "change", (v) => {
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
  });
  useEffect(() => () => document.documentElement.classList.remove("floating-away"), []);

  return (
    <div data-floating className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 md:bottom-5 md:right-5 md:gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => lenis?.scrollTo(0, { duration: 1.4 })}
            aria-label="Back to top"
            className="hidden size-11 items-center justify-center rounded-full bg-paper text-ink shadow-lg ring-1 ring-line md:inline-flex"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={contact.phoneHref}
        aria-label="Call us"
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.9 }}
        className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-paper shadow-lg md:hidden"
      >
        <Phone className="size-5" />
      </motion.a>
      <motion.a
        href={whatsappHello(pageTopic(pathname))}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative inline-flex size-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-white md:size-auto md:h-14 md:px-4 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)]"
      >
        <WhatsappIcon className="size-6" />
        <span className="hidden max-w-0 overflow-hidden md:inline whitespace-nowrap text-sm font-medium transition-all duration-500 ease-out-expo group-hover:max-w-40">Chat with us</span>
      </motion.a>
    </div>
  );
}
