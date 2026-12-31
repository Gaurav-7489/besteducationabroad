import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { BadgeCheck } from "lucide-react";
import type { FullUniversity } from "@/lib/discovery/universities";
import Flag from "../Flag";

/** A university shown by its campus photo. `courses` are the ones that match a search. `dark` is for dark backgrounds. */
export default function UniversityCard({ u, courses = [], find, dark, priority }: { u: FullUniversity; courses?: string[]; find?: string; dark?: boolean; priority?: boolean }) {
  return (
    <Link href={`/universities/${u.slug}${find ? `?find=${encodeURIComponent(find)}` : ""}`} className="group block">
      {/* data-photo: this picture travels to the university's own page (see PageTransition) */}
      <span data-photo className="relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-paper-2">
        <Image src={u.photo.src} alt="" fill priority={priority} sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 45vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
        <span className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {u.recommended && <span className="inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-xs font-semibold text-ink"><BadgeCheck className="size-3.5" /> Recommended</span>}
          {u.openFor && <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink">{u.openFor} intake open</span>}
        </span>
      </span>
      <span className="mt-3 block font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">{u.name}</span>
      <span className={clsx("mt-1 flex items-center gap-2 text-[15px]", dark ? "text-white/75" : "text-muted")}>
        <Flag country={u.country} round size={18} /> {[u.city, u.country].filter(Boolean).join(", ")}
      </span>
      {courses.length > 0 && (
        <span className="mt-2 block text-[15px] leading-snug">
          {courses.slice(0, 3).map((c) => <span key={c} className="block">{c}</span>)}
          {courses.length > 3 && <span className="block text-muted">and {courses.length - 3} more</span>}
        </span>
      )}
    </Link>
  );
}
