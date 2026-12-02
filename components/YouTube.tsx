"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { useState } from "react";
import { socials } from "@/lib/site";
import { YoutubeIcon } from "./icons";

/** Lightweight YouTube embed: loads the player only after the visitor presses play. */
export default function YouTube({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="group relative aspect-video overflow-hidden rounded-3xl bg-ink">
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
            sizes="(min-width:1024px) 600px, 100vw"
            className="object-cover opacity-80 transition duration-700 ease-out-expo group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
          <motion.span
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-1/2 top-1/2 inline-flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-ink shadow-xl"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-sun/50 [animation-duration:2s]" />
            <Play className="relative ml-1 size-7 fill-ink" />
          </motion.span>
          <span className="absolute bottom-4 left-5 text-left text-sm font-medium text-white">{title}</span>
        </button>
      )}
      <a
        href={`${socials.youtube}?sub_confirmation=1`}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-ink backdrop-blur transition hover:bg-white"
      >
        <YoutubeIcon className="size-4 text-[#FF0000]" /> Subscribe
      </a>
    </div>
  );
}
