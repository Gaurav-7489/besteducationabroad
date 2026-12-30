import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Counsel from "@/components/findout/Counsel";
import ToolHeader from "@/components/findout/ToolHeader";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { findGuide } from "@/lib/discovery/data/guides";
import { institutions } from "@/lib/discovery/data/institutions";
import { feeText, money } from "@/lib/discovery/rates";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";
import { destinations } from "@/lib/site";

export const metadata = pageMeta("/find-out/destinations", "Find my study destination", "Country guides for Finland, Italy, Japan and 12 more: how study works, living costs, how to apply and the official sites to trust.", "/images/destinations/finland.webp");

export default function Destinations() {
  const fi = findGuide("finland")!;
  const seamk = institutions.find((i) => i.slug === "seamk")!;
  const facts: [string, string][] = [["Living figure, a month", money(fi.living!.monthly)], ["SeAMK Bachelor's, a year", feeText(seamk.fees[0])], ["Institutions in BEA's list", String(institutions.filter((i) => i.destination === "finland").length)]];
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Destinations", "/find-out/destinations"])} />
      <ToolHeader title="Find my destination" intro="How study works in each country, what living there costs, how to apply and which official sites to trust." />

      <section aria-labelledby="finland" className="mt-10 bg-[#003580] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-[560px]"><Image src="/images/destinations/finland.webp" alt="Helsinki, Finland" fill priority sizes="(width < 1024px) 100vw, 50vw" className="object-cover" /></div>
          <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:max-w-[640px] lg:px-14">
            <Flag country="Finland" size={34} />
            <h2 id="finland" className="mt-5 text-5xl font-bold sm:text-7xl">Finland</h2>
            <p className="mt-5 text-lg leading-relaxed text-white/85">{fi.intro}</p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-5">
              {facts.map(([k, v]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="mt-1 text-[13px] leading-snug text-white/75">{k}</dt><dd className="text-xl font-bold tabular-nums sm:text-3xl">{v}</dd></div>)}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="sun" href="/find-out/destinations/finland">Read the Finland guide</Button>
              <Counsel label="Talk to a Finland education expert" variant="outline-light" topic="University and programme selection" ask="I'd like to talk to a Finland education expert." />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-28 pt-16">
        <h2 className="text-4xl font-bold sm:text-5xl">More countries</h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-12 border-b border-line lg:grid-cols-2">
          {destinations.filter((d) => d.slug !== "finland").map((d) => {
            const g = findGuide(d.slug)!;
            const own = institutions.filter((i) => i.destination === d.slug && i.relation !== "general").length;
            return (
              <li key={d.slug} className="border-t border-line">
                <Link href={`/find-out/destinations/${d.slug}`} data-label={d.country} className="group flex items-center gap-5 py-5">
                  <span className="relative h-24 w-20 shrink-0 overflow-hidden sm:h-28 sm:w-28"><Image src={d.image} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-110" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2.5 text-2xl font-bold tracking-tight sm:text-3xl"><Flag country={d.country} round size={24} /> {d.country}</span>
                    <span className="mt-1.5 block leading-snug text-muted">{d.tagline}</span>
                    <span className="mt-1.5 block text-sm font-medium">{[g.living && `${money(g.living.monthly, g.living.currency)} a month, official living figure`, own > 0 && `${own} in BEA's list`].filter(Boolean).join(" · ") || "Costs on request"}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
