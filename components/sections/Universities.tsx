import * as motion from "motion/react-m";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allUniversities, inCountry, type FullUniversity } from "@/lib/discovery/universities";
import { destinations } from "@/lib/site";
import Flag from "../Flag";
import { Reveal, SplitHeading } from "../ui/Reveal";
import { ShowMore } from "../ui/ShowMore";
import UniversityCard from "../universities/UniversityCard";
import LogoMarquee from "./LogoMarquee";

const STEP = 6;
const countries = destinations.filter((d) => inCountry(d.country).length > 0);
// Countries with one or two universities share a panel at the end, so the page stays a sensible length.
const large = countries.filter((d) => inCountry(d.country).length > 2);
const small = countries.filter((d) => !large.includes(d));

function Panel({ title, flags, list, tinted, href }: { title: string; flags: string[]; list: FullUniversity[]; tinted: boolean; href: string }) {
  const recommended = list.filter((u) => u.recommended).length;
  return (
    <div className={`grid grid-cols-1 gap-6 rounded-[36px] p-5 sm:p-8 lg:grid-cols-12 ${tinted ? "bg-paper-2" : "bg-white/60 ring-1 ring-line"}`}>
      <div className="min-w-0 lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, rotate: -10, scale: 0.6 }}
            whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
            className={flags.length === 1 ? "inline-block overflow-hidden rounded-xl shadow-lg ring-4 ring-white" : "flex flex-wrap gap-y-2 pl-2"}
          >
            {flags.length === 1 ? (
              <Flag country={flags[0]} size={72} className="!rounded-none !shadow-none" />
            ) : (
              flags.map((c) => <Flag key={c} country={c} round size={38} className="-ml-2 ring-2 ring-white" />)
            )}
          </motion.div>
          <h3 className="mt-5 text-4xl font-bold sm:text-5xl">{title}</h3>
          <p className="mt-1 text-muted">
            {list.length} universit{list.length === 1 ? "y" : "ies"}
            {recommended > 0 && ` · ${recommended} recommended`}
          </p>
          <p className="mt-4">
            <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium underline decoration-sun-deep decoration-2 underline-offset-4">
              Search courses <ArrowUpRight className="size-4" />
            </Link>
          </p>
        </div>
      </div>
      {/* Phones: one swipeable row per country. Larger screens: a grid, a few rows at a time. */}
      <div className="min-w-0 lg:col-span-8">
        <ShowMore step={STEP} className="flex snap-x gap-4 overflow-x-auto [scrollbar-width:none] max-sm:-mx-5 max-sm:scroll-px-5 max-sm:px-5 sm:grid sm:grid-cols-2 sm:gap-y-8 [&::-webkit-scrollbar]:hidden">
          {list.map((u, i) => (
            <motion.li
              key={u.slug}
              className={`shrink-0 snap-start ${list.length > 1 ? "max-sm:w-[78%]" : "max-sm:w-full"}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <UniversityCard u={u} />
            </motion.li>
          ))}
        </ShowMore>
      </div>
    </div>
  );
}

export default function Universities() {
  return (
    <section className="py-16 md:py-24" id="universities">
      <div className="container-x">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <SplitHeading text="Popular universities" className="text-5xl font-bold sm:text-7xl" />
          <Reveal className="text-sm text-muted md:text-right">
            {allUniversities.length} universities across {countries.length} countries
          </Reveal>
        </div>
      </div>

      <div className="mt-6">
        <LogoMarquee />
      </div>

      <div className="container-x mt-10 space-y-6">
        {large.map((d, i) => (
          <Panel key={d.slug} title={d.country} flags={[d.country]} list={inCountry(d.country)} tinted={i % 2 > 0} href={`/find-out?q=${encodeURIComponent(d.country)}`} />
        ))}
        <Panel title="More countries" flags={small.map((d) => d.country)} list={small.flatMap((d) => inCountry(d.country))} tinted={large.length % 2 > 0} href="/find-out" />
      </div>
    </section>
  );
}
