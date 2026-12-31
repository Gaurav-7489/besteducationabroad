import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { universities, type Destination } from "@/lib/site";
import Flag from "./Flag";

/** A country as a photo tile. Opens its own page, and the photo travels there with it. */
export default function DestinationTile({ d, big, className, id }: { d: Destination; big?: boolean; className?: string; id?: string }) {
  const n = universities.filter((u) => u.country === d.country).length;
  return (
    <Link id={id} href={`/destination/${d.slug}`} data-country={d.slug} className={clsx("group relative block overflow-hidden rounded-[24px] bg-ink", className)}>
      <span data-photo className="absolute inset-0 overflow-hidden">
        <Image src={d.image} alt="" fill sizes={big ? "(min-width:768px) 620px, 62vw" : "300px"} className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-105" />
      </span>
      <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <Flag country={d.country} round size={big ? 38 : 30} className="absolute left-4 top-4 ring-2 ring-white" />
      <span className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
        <span className={clsx("block font-display font-bold leading-tight tracking-tight", big ? "text-3xl sm:text-4xl" : "text-xl")}>{d.country}</span>
        {n > 0 && <span className="text-sm text-white/80">{n} universit{n === 1 ? "y" : "ies"}</span>}
      </span>
      <span className="absolute bottom-4 right-4 hidden size-10 translate-y-2 items-center justify-center rounded-full bg-sun text-ink opacity-0 transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 md:inline-flex">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
