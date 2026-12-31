"use client";

import Image from "next/image";
import * as motion from "motion/react-m";
import { Play } from "lucide-react";
import { useState } from "react";
import { socials } from "@/lib/nav";
import { YoutubeLogo } from "./brandLogos";

/**
 * Lightweight YouTube embed: loads the player only after the visitor presses play.
 * `bleed`: square corners on phones, for when the player runs edge to edge.
 */
export default function YouTube({ id, title, bleed }: { id: string; title: string; bleed?: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative aspect-video overflow-hidden bg-ink ${bleed ? "rounded-none sm:rounded-3xl" : "rounded-3xl"}`}
    >
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button onClick={() => setPlay(true)} className="absolute inset-0 size-full" aria-label={`Play video: ${title}`}>
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width:1024px) 720px, 100vw"
            className="object-cover opacity-80 transition duration-700 ease-out-expo group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
          {/* soft pulse so it reads as playable */}
          <span className="absolute left-1/2 top-1/2 size-[72px] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-sun/40 [animation-duration:2.2s] sm:size-20" />
          <motion.span
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-1/2 top-1/2 inline-flex size-[72px] -translate-x-1/2 -translate-y-1/2 items-center sm:size-20 justify-center rounded-full bg-sun text-ink shadow-xl"
          >
            <Play className="relative ml-1 size-7 fill-ink" />
          </motion.span>
          <span className="absolute bottom-4 left-5 text-left text-sm font-medium text-white">{title}</span>
        </button>
      )}
      <a
        href={`${socials.youtube}?sub_confirmation=1`}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 top-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-medium text-ink transition hover:bg-white"
      >
        <YoutubeLogo className="size-4" /> Subscribe
      </a>
    </motion.div>
  );
}
