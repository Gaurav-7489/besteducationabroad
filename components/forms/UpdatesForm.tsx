"use client";

import { ArrowRight } from "lucide-react";
import * as motion from "motion/react-m";
import { useState } from "react";
import { updatesUrl } from "@/lib/smartconnect/whatsapp";

/**
 * Footer request for email updates. There is no mailing-list service, so this
 * opens WhatsApp with the request written out and says exactly that.
 */
export default function UpdatesForm() {
  const [link, setLink] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const url = updatesUrl(String(new FormData(e.currentTarget).get("email")).trim());
        setLink(url);
        window.open(url, "_blank", "noopener,noreferrer");
      }}
      className="w-full"
    >
      <div className="group flex h-14 items-center rounded-full bg-white/5 p-1.5 pl-5 ring-1 ring-white/15 transition-all duration-300 focus-within:ring-2 focus-within:ring-sun">
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Enter your email"
          aria-label="Email for updates"
          aria-describedby="updates-note"
          className="h-full min-w-0 flex-1 bg-transparent text-base text-paper outline-none placeholder:text-white/40 sm:text-[15px]"
        />
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.92 }} type="submit" aria-label="Request updates on WhatsApp" className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-ink">
          <ArrowRight className="size-4" />
        </motion.button>
      </div>
      <p id="updates-note" role="status" className="mt-2 pl-5 text-xs leading-relaxed text-white/60">
        {link ? (
          <>
            Press Send in WhatsApp to finish your request. Didn&apos;t open?{" "}
            <a href={link} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              Open WhatsApp
            </a>
          </>
        ) : (
          "Opens WhatsApp with your request ready to send to BEA."
        )}
      </p>
    </form>
  );
}
