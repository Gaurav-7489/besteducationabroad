"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/site";
import { WhatsappIcon } from "@/components/icons";
import { ExpandPanel, useExpand } from "@/components/ExpandPanel";

/** Expert card: tap or click to expand it into a 70% side panel. */
export default function ExpertCard({ name, role, photo, initials }: { name: string; role: string; photo?: string; initials: string }) {
  const { open, side, ref, close, trigger } = useExpand();
  const id = `expert-${initials}-${name.length}`;

  const Photo = ({ big }: { big?: boolean }) =>
    photo ? (
      <Image src={photo} alt={name} fill sizes={big ? "40vw" : "(min-width:1024px) 25vw, 50vw"} className="object-cover" />
    ) : (
      <span className="absolute inset-0 flex items-center justify-center bg-paper-2 text-6xl font-bold text-ink/20">{initials}</span>
    );

  return (
    <li className="overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
      <div ref={ref as React.RefObject<HTMLDivElement>} className="group relative aspect-[6/5] cursor-pointer" aria-label={`More about ${name}`} {...trigger}>
        {!open && (
          <motion.div layoutId={id} className="absolute inset-0 overflow-hidden bg-paper-2" transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            <Photo />
            <span className="absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </span>
          </motion.div>
        )}
      </div>
      <div className="p-5">
        <p className="text-lg font-bold">{name}</p>
        <p className="text-sm text-muted">{role}</p>
      </div>

      <ExpandPanel id={id} open={open} side={side} onClose={close} label={name} media={<Photo big />}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sun">Our expert</p>
          <h3 className="mt-4 text-4xl font-bold leading-[0.98] sm:text-6xl">{name}</h3>
          <p className="mt-4 text-xl text-paper/75">{role}</p>
          <p className="mt-8 max-w-md text-paper/60">
            Part of the Best Education Abroad team, a diverse group of professionals delivering global expertise, local insights and proven results.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact-us#enquire" onClick={close} className="inline-flex items-center gap-2 rounded-full bg-sun px-5 py-3 text-sm font-bold text-ink">
            Book a consultation <ArrowUpRight className="size-4" />
          </Link>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white">
            <WhatsappIcon className="size-4" /> WhatsApp
          </a>
        </div>
      </ExpandPanel>
    </li>
  );
}
