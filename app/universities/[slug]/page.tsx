import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Counsel from "@/components/findout/Counsel";
import CourseSelect from "@/components/findout/CourseSelect";
import FindOutKit from "@/components/findout/FindOutKit";
import { levelShort } from "@/components/findout/format";
import SaveButtons from "@/components/findout/SaveButtons";
import SourceNote from "@/components/findout/SourceNote";
import WindowLine from "@/components/findout/WindowLine";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/Button";
import { findInstitution, institutions } from "@/lib/discovery/data/institutions";
import { programmesOf } from "@/lib/discovery/data/programmes";
import { feeText } from "@/lib/discovery/rates";
import { scholarshipsOf } from "@/lib/discovery/search";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";
import { destinations } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
const own = institutions.filter((i) => i.relation !== "general");
export const dynamicParams = false;
export const generateStaticParams = () => own.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: Props) {
  const i = findInstitution((await params).slug);
  if (!i) return {};
  return pageMeta(`/universities/${i.slug}`, `${i.name}, ${i.country}: courses, fees and entry`, `${i.about.slice(0, 110)} Courses, fees, entry rules and how to ask BEA.`);
}

const h2 = "text-3xl font-bold sm:text-4xl";
const gap = <p className="text-muted">We couldn&apos;t confirm this on the university&apos;s own site. Ask BEA for the current details.</p>;

export default async function UniversityPage({ params }: Props) {
  const i = findInstitution((await params).slug);
  if (!i || i.relation === "general") notFound();
  const d = destinations.find((x) => x.slug === i.destination)!;
  const courses = programmesOf(i.slug);
  const grants = scholarshipsOf(i);
  const more = own.filter((x) => x.destination === i.destination && x.slug !== i.slug).slice(0, 4);
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Universities", "/find-out/universities"], [i.name, `/universities/${i.slug}`])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: i.name, url: i.website, address: { "@type": "PostalAddress", addressLocality: i.city, addressCountry: i.country }, ...(courses.length && { hasOfferCatalog: { "@type": "OfferCatalog", name: "Courses", itemListElement: courses.filter((c) => c.status === "official").map((c) => ({ "@type": "Course", name: c.title, description: `${c.title}, ${levelShort[c.level]} at ${i.name}`, provider: { "@type": "CollegeOrUniversity", name: i.name } })) } }) }} />
      <div className="container-x pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
          <Link href="/find-out/universities" data-label="Universities" className="inline-flex min-h-11 items-center underline decoration-ink/25 underline-offset-4 hover:text-ink">Universities</Link><span aria-hidden className="mx-2">/</span>
          <Link href={`/find-out/destinations/${i.destination}`} data-label={i.country} className="inline-flex min-h-11 items-center underline decoration-ink/25 underline-offset-4 hover:text-ink">{i.country}</Link>
        </nav>
      </div>
      <section className="container-x mt-3 grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div>
            {i.logo && <Image src={`/images/unis/${i.logo}.webp`} alt="" width={180} height={72} className="mb-7 max-h-16 w-auto object-contain mix-blend-multiply" />}
            <h1 className="text-5xl font-bold leading-[0.95] sm:text-7xl">{i.name}</h1>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
              <Flag country={i.country} round size={24} /> {[i.city, i.country].filter(Boolean).join(", ")}
              {i.relation === "recommended" && <span className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-sm font-semibold"><BadgeCheck className="size-4" /> Recommended</span>}
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{i.about}</p>
            {i.note && <p className="mt-3 max-w-xl"><span className="text-muted">BEA suggests it for:</span> {i.note}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button href="#courses" size="lg" variant="sun">Choose courses</Button>
            <SaveButtons slug={i.slug} name={i.name} />
          </div>
        </div>
        <div className="relative min-h-60 overflow-hidden lg:col-span-5 lg:min-h-[440px]">
          <Image src={d.image} alt={`${i.country}, the country where ${i.name} is`} fill priority sizes="(width < 1024px) 100vw, 480px" className="object-cover" />
        </div>
      </section>

      <div className="container-x grid grid-cols-1 gap-x-16 gap-y-14 pb-28 pt-16 lg:grid-cols-12">
        <section id="courses" className="scroll-mt-28 lg:col-span-7">
          <h2 className={h2}>Courses</h2>
          <p className="mb-6 mt-3 text-muted">Tap the plus to select what interests you, then ask BEA about it. Tap a course for details.</p>
          <CourseSelect slug={i.slug} name={i.name} />
        </section>

        <div className="space-y-12 lg:col-span-5">
          <section>
            <h2 className={h2}>Fees</h2>
            <div className="mt-4 space-y-5">
              {i.fees.map((f) => (
                <div key={`${f.level}${f.label}`}>
                  <p className="text-2xl font-bold tracking-tight tabular-nums">{feeText(f)} <span className="text-base font-medium tracking-normal text-muted">a year, {f.label ?? levelShort[f.level]}</span></p>
                  {f.note && <p className="mt-0.5 text-[15px]">{f.note}</p>}
                  <SourceNote source={f.source} className="mt-1" />
                </div>
              ))}
              {i.fees.length === 0 && !i.feeNote && gap}
              {i.feeNote && <p className="text-muted">{i.feeNote}</p>}
              <Button variant="outline" href={`/find-out/budget?university=${i.slug}`}>Work out the full cost</Button>
            </div>
          </section>
          <section>
            <h2 className={h2}>Getting in</h2>
            <div className="mt-4 space-y-5">
              {i.rules.map((r) => (
                <div key={r.level} className="space-y-2">
                  <p className="font-semibold">{levelShort[r.level]}</p>
                  <p>{r.text}</p>
                  {r.englishText && <p>{r.englishText}</p>}
                  {r.alsoAsked && <ul className="list-disc pl-5">{r.alsoAsked.map((a) => <li key={a}>{a}</li>)}</ul>}
                  <SourceNote source={r.source} />
                </div>
              ))}
              {i.rules.length === 0 && gap}
              <Button variant="outline" href={`/find-out/eligibility?university=${i.slug}`}>Check my eligibility</Button>
            </div>
          </section>
          <section>
            <h2 className={h2}>Application dates</h2>
            <div className="mt-4 space-y-4">{i.windows.map((w) => <div key={w.name}><WindowLine w={w} /><SourceNote source={w.source} className="mt-1" /></div>)}{i.windows.length === 0 && gap}</div>
          </section>
          {grants.length > 0 && (
            <section>
              <h2 className={h2}>Scholarships</h2>
              <ul className="mt-4 space-y-4">{grants.map((s) => <li key={s.id}><p className="font-semibold">{s.name}: {s.amount}</p><p className="mt-0.5 text-[15px] text-muted">{s.eligibility}</p><SourceNote source={s.source} className="mt-1" /></li>)}</ul>
            </section>
          )}
          {i.website && <p><a href={i.website} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-sun-deep decoration-2 underline-offset-4">Official site <ArrowUpRight className="size-4" /></a></p>}
          <Counsel label="Help me prepare my application" topic="Admissions and applications" ask={`please help me prepare my application to ${i.name}.`} />
        </div>
      </div>

      {more.length > 0 && (
        <section className="border-t border-line pb-32 pt-12">
          <div className="container-x">
            <h2 className="text-2xl font-bold">More in {i.country}</h2>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-1">{more.map((m) => <li key={m.slug}><Link href={`/universities/${m.slug}`} data-label={m.name} className="inline-flex min-h-11 items-center text-lg font-medium underline decoration-ink/25 underline-offset-4 hover:decoration-ink">{m.name}</Link></li>)}<li><Link href={`/find-out/universities?destination=${i.destination}`} data-label="Universities" className="inline-flex min-h-11 items-center gap-1 text-lg font-medium underline decoration-sun-deep decoration-2 underline-offset-4">All in {i.country} <ArrowUpRight className="size-4" /></Link></li></ul>
          </div>
        </section>
      )}
      <FindOutKit />
    </>
  );
}
