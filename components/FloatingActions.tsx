"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUp, Phone } from "lucide-react";
import { useLenis } from "lenis/react";
import { useState } from "react";
import { contact } from "@/lib/site";
import { WhatsappIcon } from "./icons";

export default function FloatingActions() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  const lenis = useLenis();
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 600));

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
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
            className="inline-flex size-11 items-center justify-center rounded-full bg-paper text-ink shadow-lg ring-1 ring-line"
          >
            <ArrowUp className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={contact.phoneHref}
        aria-label="Call us"
        whileHover={{ y: -3, rotate: -10 }}
        whileTap={{ scale: 0.9 }}
        className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-paper shadow-lg md:hidden"
      >
        <Phone className="size-5" />
      </motion.a>
      <motion.a
        href={contact.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 16 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group relative inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] pl-4 pr-4 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)]"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
        <WhatsappIcon className="size-6" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-500 ease-out-expo group-hover:max-w-40">Chat with us</span>
      </motion.a>
    </div>
  );
}
