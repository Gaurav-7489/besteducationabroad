import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Check } from "lucide-react";
import { destinations, universities } from "@/lib/site";
import { EnquiryButton } from "@/components/smartconnect/EnquiryButton";
import Flag, { flagCode } from "@/components/Flag";

const countries = destinations.filter((d) => d.region === "Europe");

/**
 * Europe, country by country: a white card inside a frame of the country's flag.
 * Deliberately ordinary page content. These used to be sticky cards that shrank and
 * dimmed over full-screen flags while scrolling; browsers ran out of graphics memory
 * and drew them blank or black. Please don't tie anything here to the scroll position.
 */
export default function EuropeCards() {
  return (
    <div className="container-x space-y-5 py-10 md:space-y-8 md:py-14">
      {countries.map((d, i) => {
        const unis = universities.filter((u) => u.country === d.country);
        return (
          <article key={d.slug} id={d.slug} className="relative overflow-hidden rounded-[32px] bg-paper-2 p-2.5 ring-1 ring-line md:rounded-[44px] md:p-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/flags/${flagCode[d.country]}.svg`} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
            <div className="relative grid overflow-hidden rounded-[24px] bg-white md:min-h-[480px] md:grid-cols-2 md:rounded-[28px]">
              <div data-photo className={`relative aspect-[16/10] overflow-hidden bg-paper-2 md:aspect-auto ${i % 2 ? "md:order-last" : ""}`}>
                <Image src={d.image} alt="" fill sizes="(min-width:768px) 600px, 100vw" className="object-cover" />
                <Flag country={d.country} size={48} className="absolute bottom-4 left-4 !rounded-lg ring-2 ring-white/80 md:bottom-6 md:left-6" />
              </div>
              <div className="flex min-w-0 flex-col p-5 sm:p-10">
                <h3 className="text-[2rem] font-bold sm:text-5xl">{d.country}</h3>
                <p className="mt-2 text-[15px] leading-snug text-muted sm:mt-3 sm:text-lg">{d.tagline}</p>
                <ul className="mt-4 space-y-1.5 text-[15px] leading-snug sm:mt-6 sm:space-y-2 sm:text-base">
                  {d.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 sm:gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-leaf sm:mt-1" />
                      {h}
                    </li>
                  ))}
                </ul>
                {unis.length > 0 && (
                  // Phones: one swipeable row. Larger screens: wrap.
                  <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                    {unis.slice(0, 6).map((u) => (
                      <Link key={u.slug} href={`/universities/${u.slug}`} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-sm ring-1 ring-line transition-colors hover:bg-sun">
                        {u.recommended && <BadgeCheck className="size-3.5 text-leaf" aria-label="Recommended" />}
                        {u.name}
                      </Link>
                    ))}
                    {unis.length > 6 && <Link href={`/destination/${d.slug}`} className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-paper px-3 py-1.5 text-sm font-medium ring-1 ring-line transition-colors hover:bg-sun">and {unis.length - 6} more</Link>}
                  </div>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 sm:pt-8">
                  <EnquiryButton enquiry={{ kind: "destination", values: { country: d.country } }}>Plan {d.country}</EnquiryButton>
                  <Link href={`/destination/${d.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-sun-deep decoration-2 underline-offset-4">
                    See {d.country} <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
