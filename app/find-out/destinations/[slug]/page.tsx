import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Counsel from "@/components/findout/Counsel";
import PreferDestination from "@/components/findout/PreferDestination";
import { levelShort, relationText } from "@/components/findout/format";
import SaveButtons from "@/components/findout/SaveButtons";
import SourceNote from "@/components/findout/SourceNote";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { findGuide, guides } from "@/lib/discovery/data/guides";
import { feeText, money } from "@/lib/discovery/rates";
import { searchInstitutions, searchProgrammes, searchScholarships } from "@/lib/discovery/search";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";
import { destinations } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ slug: g.destination }));

export async function generateMetadata({ params }: Props) {
  const g = findGuide((await params).slug);
  if (!g) return {};
  const d = destinations.find((x) => x.slug === g.destination)!;
  return pageMeta(`/find-out/destinations/${g.destination}`, `Study in ${g.country}: guide for Indian students`, g.intro.slice(0, 155), d.image.endsWith(".svg") ? undefined : d.image);
}

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
      <div className="mt-5 max-w-[68ch] text-lg leading-relaxed">{children}</div>
    </section>
  );
}

export default async function DestinationGuide({ params }: Props) {
  const g = findGuide((await params).slug);
  if (!g) notFound();
  const d = destinations.find((x) => x.slug === g.destination)!;
  const unis = searchInstitutions({ destination: g.destination });
  const courses = searchProgrammes({ destination: g.destination });
  const grants = searchScholarships({ destination: g.destination });
  const topics = [...new Set(courses.map((c) => c.field))].length;
  const links = [["system", "How it works"], ["universities", "Universities"], ["costs", "Costs"], ["life", "Daily life"], ["career", "Work and career"], ["apply", "How to apply"], ["official", "Official sites"]];
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Destinations", "/find-out/destinations"], [g.country, `/find-out/destinations/${g.destination}`])} />
      <div className="container-x pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
          <Link href="/find-out" className="inline-flex min-h-11 items-center underline decoration-ink/25 underline-offset-4 hover:text-ink">Find Out</Link><span aria-hidden className="mx-2">/</span>
          <Link href="/find-out/destinations" data-label="Destinations" className="inline-flex min-h-11 items-center underline decoration-ink/25 underline-offset-4 hover:text-ink">Destinations</Link><span aria-hidden className="mx-2">/</span>
          <span aria-current="page">{g.country}</span>
        </nav>
        <div className="mt-2 grid grid-cols-1 items-end gap-x-10 gap-y-5 lg:grid-cols-12">
          <h1 className="flex flex-wrap items-center gap-x-5 text-6xl font-bold leading-none sm:text-8xl lg:col-span-6">{g.country} <Flag country={g.country} size={44} /></h1>
          <div className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-muted">{g.intro}</p>
            <div className="mt-5 flex flex-wrap gap-3"><PreferDestination slug={g.destination} country={g.country} /><Button variant="outline" href={`/find-out/universities?destination=${g.destination}`}>{`Universities in ${g.country}`}</Button></div>
          </div>
        </div>
      </div>
      <div className="relative mt-10 h-[44vh] min-h-64 sm:h-[56vh]"><Image src={d.image} alt={`${g.country}: ${d.tagline}`} fill priority sizes="100vw" className="object-cover" /></div>

      <div className="container-x grid grid-cols-1 gap-x-14 pb-28 pt-12 lg:grid-cols-12 lg:pt-16">
        <nav aria-label="On this page" className="lg:col-span-3">
          <ul className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-8 [scrollbar-width:none] lg:sticky lg:top-28 lg:mx-0 lg:block lg:px-0">
            {links.map(([id, label]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium ring-1 ring-inset ring-ink/15 hover:bg-sun lg:px-0 lg:ring-0 lg:hover:bg-transparent lg:hover:underline">{label}</a></li>)}
          </ul>
        </nav>

        <div className="min-w-0 lg:col-span-9">
          <Part id="system" title="How it works"><p>{g.system}</p></Part>
          <Part id="universities" title="Universities and programmes">
            <p>{g.institutions}</p>
            <ul className="mt-6 border-b border-line text-base">
              {unis.map((i) => (
                <li key={i.slug} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line py-4">
                  <div className="min-w-0 flex-1 basis-60">
                    <p className="text-lg font-bold leading-tight tracking-tight">{i.relation === "general" ? <a href={i.website} target="_blank" rel="noreferrer" className="underline decoration-ink/25 underline-offset-4">{i.name}</a> : <Link href={`/universities/${i.slug}`} data-label={i.name} className="underline decoration-ink/25 underline-offset-4">{i.name}</Link>}</p>
                    <p className="mt-1 text-[15px] text-muted">{[i.city, relationText[i.relation], i.fees[0] && `${feeText(i.fees[0])} a year, ${levelShort[i.fees[0].level]}`].filter(Boolean).join(" · ")}</p>
                  </div>
                  <SaveButtons slug={i.slug} name={i.name} />
                </li>
              ))}
            </ul>
            {courses.length > 0 && <p className="mt-5"><Link href={`/find-out/courses?destination=${g.destination}`} data-label="Courses" className="font-medium underline decoration-sun-deep decoration-2 underline-offset-4">See {courses.length} {courses.length === 1 ? "course" : "courses"} in {topics} {topics === 1 ? "field" : "fields"}</Link></p>}
          </Part>
          <Part id="costs" title="Costs">
            <h3 className="font-bold tracking-normal">Tuition</h3>
            <p className="mt-1">{g.tuition}</p>
            <h3 className="mt-6 font-bold tracking-normal">Living</h3>
            {g.living ? (
              <>
                <p className="mt-2 text-4xl font-bold tracking-tight tabular-nums">{money(g.living.monthly, g.living.currency)} <span className="text-lg font-medium tracking-normal">a month</span></p>
                <p className="mt-2">{g.living.text}</p>
                <SourceNote source={g.living.source} className="mt-2" />
              </>
            ) : <p className="mt-1">We couldn&apos;t confirm an official monthly figure for {g.country}. Add your own in the budget tool, or ask BEA.</p>}
            <h3 className="mt-6 font-bold tracking-normal">Scholarships</h3>
            <p className="mt-1">{grants.length ? <Link href={`/find-out/scholarships?destination=${g.destination}`} data-label="Scholarships" className="font-medium underline decoration-sun-deep decoration-2 underline-offset-4">{grants.length} listed for {g.country}</Link> : "None confirmed here yet."}</p>
            <div className="mt-6"><Button href={`/find-out/budget${unis[0]?.relation !== "general" ? `?university=${unis[0].slug}` : ""}`}>Calculate my budget</Button></div>
          </Part>
          <Part id="life" title="Daily life">
            <h3 className="font-bold tracking-normal">Where students live</h3><p className="mt-1">{g.accommodation}</p>
            <h3 className="mt-6 font-bold tracking-normal">What it feels like</h3><p className="mt-1">{g.lifestyle}</p>
          </Part>
          <Part id="career" title="Work and career"><p>{g.career}</p></Part>
          <Part id="apply" title="How to apply">
            <ol className="space-y-4">{g.apply.map((s, n) => <li key={s} className="flex gap-4"><span aria-hidden className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-sun text-sm font-bold">{n + 1}</span>{s}</li>)}</ol>
          </Part>
          <Part id="official" title="Official sites">
            <p>Rules and fees change. These are the places to check them.</p>
            <ul className="mt-4 border-b border-line">{g.resources.map((r) => <li key={r.url} className="border-t border-line"><a href={r.url} target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-4 font-medium hover:underline">{r.label} <ArrowUpRight className="size-4 shrink-0" /></a></li>)}</ul>
          </Part>
          <div className="flex flex-wrap items-center justify-between gap-5 bg-ink p-6 text-paper sm:p-9">
            <p className="max-w-sm text-2xl font-bold leading-tight tracking-tight">Questions about {g.country}?</p>
            <Counsel label={g.country === "Finland" ? "Talk to a Finland education expert" : `Ask about ${g.country}`} variant="sun" topic="University and programme selection" ask={`I'd like to know more about studying in ${g.country}.`} />
          </div>
        </div>
      </div>
    </>
  );
}
