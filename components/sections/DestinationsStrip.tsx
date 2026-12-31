import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { destinations, universities, type Region } from "@/lib/site";
import DestinationMap from "../DestinationMap";
import DestinationTile from "../DestinationTile";
import Flag from "../Flag";
import { Reveal, SplitHeading } from "../ui/Reveal";

const finland = destinations.find((d) => d.region === "Finland")!;

/** Finland across the full width. */
export function FinlandTile() {
  return (
    <Link href="/destination/finland" data-country="finland" className="group relative block min-h-[340px] overflow-hidden rounded-[28px] bg-[#003580] text-white md:min-h-[420px] md:rounded-[36px]">
      <span data-photo className="absolute inset-0 overflow-hidden md:left-[36%]">
        <Image src={finland.image} alt="" fill sizes="(min-width:768px) 800px, 100vw" className="object-cover transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03]" />
      </span>
      <span className="absolute inset-0 bg-gradient-to-t from-[#003580] via-[#003580]/60 to-transparent md:bg-gradient-to-r md:from-[36%] md:via-[#003580]/40 md:via-[62%]" />
      <span className="relative flex min-h-[inherit] flex-col justify-end p-6 md:max-w-[52%] md:justify-center md:p-14">
        <Flag country="Finland" size={44} />
        <span className="mt-5 block font-display text-5xl font-bold leading-none tracking-tight sm:text-7xl">Finland</span>
        <span className="mt-4 block text-lg leading-snug text-white/85">{finland.tagline}</span>
        <span className="mt-6 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-sun px-5 font-semibold text-ink">
          {universities.filter((u) => u.country === "Finland").length} universities <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  );
}

/** A region's countries: a swipeable row on phones, a grid with the first country larger on wider screens. */
export function RegionTiles({ region, ids }: { region: Exclude<Region, "Finland">; ids?: boolean }) {
  const list = destinations.filter((d) => d.region === region);
  const first = region === "Europe" ? "md:col-span-2 md:row-span-2" : "md:col-span-2";
  return (
    <ul className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:auto-rows-[190px] md:grid-cols-4 md:px-0 [&::-webkit-scrollbar]:hidden">
      {list.map((d, i) => (
        <li key={d.slug} id={ids ? d.slug : undefined} className={`w-[62vw] shrink-0 snap-start sm:w-[260px] md:w-auto ${i ? "" : first}`}>
          <DestinationTile d={d} big={!i} className="h-[210px] md:h-full" />
        </li>
      ))}
    </ul>
  );
}

/** Study destinations: Finland first, then Europe, then the rest of the world. */
export default function DestinationsStrip() {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SplitHeading text="Study destinations" className="text-4xl font-bold sm:text-6xl" />
        <Link href="/destination" className="group inline-flex min-h-11 w-fit items-center gap-1 rounded-full bg-white px-4 text-[15px] font-medium ring-1 ring-line">
          All destinations <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <DestinationMap>
        <Reveal className="mt-4 md:mt-6"><FinlandTile /></Reveal>
        <Reveal className="mt-12 md:mt-16">
          <h3 className="mb-5 text-2xl font-bold sm:text-4xl">Europe</h3>
          <RegionTiles region="Europe" />
        </Reveal>
        <Reveal className="mt-12 md:mt-16">
          <h3 className="mb-5 text-2xl font-bold sm:text-4xl">Japan, USA, Canada and beyond</h3>
          <RegionTiles region="World" />
        </Reveal>
      </DestinationMap>
    </section>
  );
}
