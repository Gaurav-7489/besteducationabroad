import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { inCountry, inRegion, type FullUniversity } from "@/lib/discovery/universities";
import { destinations, type Region } from "@/lib/site";
import Flag from "../Flag";
import { Rail } from "../ui/Rail";
import { Reveal } from "../ui/Reveal";
import UniversityCard from "../universities/UniversityCard";

const heading: Record<Region, string> = { Finland: "Universities in Finland", Europe: "Rest of Europe", World: "Japan, USA, Canada and beyond" };
const countriesIn = (region: Region) => destinations.filter((d) => d.region === region);

/** A few from each country, so one country with many universities doesn't fill the whole row. */
const pick = (region: Region): FullUniversity[] => (region === "Finland" ? inRegion(region).slice(0, 10) : countriesIn(region).flatMap((d) => inCountry(d.country).slice(0, 3)));

/** One region's universities in a row. Finland, BEA's priority, stands on its own blue. */
export function RegionUniversities({ region, id }: { region: Region; id?: string }) {
  const all = inRegion(region);
  const finland = region === "Finland";
  return (
    <section id={id} className={finland ? "bg-[#003580] py-16 text-white md:py-24" : "py-14 md:py-20"}>
      <Rail
        label={heading[region]}
        head={
          <Reveal>
            {finland && <Flag country="Finland" size={40} className="mb-5" />}
            <h2 className={`font-bold ${finland ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl"}`}>{heading[region]}</h2>
            {finland ? (
              <p className="mt-4 max-w-xl text-lg text-white/75">Taught in English, close to industry, and where BEA knows the way best.</p>
            ) : (
              <ul className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
                {countriesIn(region).map((d) => {
                  const n = inCountry(d.country).length;
                  return (
                    <li key={d.slug} className="shrink-0">
                      <Link href={`/destination/${d.slug}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[15px] font-medium ring-1 ring-line transition-colors hover:bg-sun">
                        <Flag country={d.country} round size={26} /> {d.country} {n > 0 && <span className="text-muted">{n}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>
        }
      >
        {pick(region).map((u) => (
          <li key={u.slug} className="w-[74vw] shrink-0 snap-start sm:w-[340px]"><UniversityCard u={u} dark={finland} /></li>
        ))}
        {finland && (
          <li className="w-[60vw] shrink-0 snap-start sm:w-[260px]">
            <Link href="/destination/finland" className="group flex aspect-[4/3] w-full flex-col justify-between rounded-[22px] bg-sun p-5 text-ink sm:aspect-square">
              <span className="text-2xl font-bold leading-tight">See all {all.length} in Finland</span>
              <ArrowUpRight className="size-8 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </li>
        )}
      </Rail>
    </section>
  );
}

/** Every region: Finland first, then the rest of Europe, then everywhere else. */
export default function Universities() {
  return (
    <div id="universities" className="scroll-mt-24">
      <RegionUniversities region="Finland" />
      <RegionUniversities region="Europe" />
      <RegionUniversities region="World" />
    </div>
  );
}
