import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BadgeCheck } from "lucide-react";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import CourseSelect from "@/components/universities/CourseSelect";
import UniversityCard from "@/components/universities/UniversityCard";
import { CHECKED } from "@/lib/discovery/data/universities";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";
import { allUniversities, findUniversity } from "@/lib/discovery/universities";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => allUniversities.map((u) => ({ slug: u.slug }));

export async function generateMetadata({ params }: Props) {
  const u = findUniversity((await params).slug);
  if (!u) return {};
  return pageMeta(`/universities/${u.slug}`, `${u.name}, ${u.country}: courses and fees`, `${u.about} ${u.courses.length ? `See ${u.partial ? "" : "all "}${u.courses.length} courses` : "Ask about courses"} and apply with BEA.`, u.photo.src);
}

export default async function UniversityPage({ params }: Props) {
  const u = findUniversity((await params).slug);
  if (!u) notFound();
  const more = allUniversities.filter((x) => x.country === u.country && x.slug !== u.slug).slice(0, 3);
  return (
    <div className="pb-28">
      <JsonLd data={breadcrumbs(["Home", "/"], [u.country, `/destination/${u.destination}`], [u.name, `/universities/${u.slug}`])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: u.name, url: u.website, address: { "@type": "PostalAddress", addressLocality: u.city, addressCountry: u.country } }} />
      <header className="container-x pt-6 md:pt-10">
        <Link href={`/destination/${u.destination}`} className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-muted hover:text-ink"><ArrowLeft className="size-4" /> Study in {u.country}</Link>
        <div className="mt-2 grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-2">
          <div>
            <h1 className="text-balance text-4xl font-bold leading-none sm:text-6xl">{u.name}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
              <Flag country={u.country} round size={22} /> {[u.city, u.country].filter(Boolean).join(", ")}
              {u.recommended && <span className="inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 text-sm font-semibold"><BadgeCheck className="size-4" /> Recommended</span>}
            </p>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{u.about}</p>
            {u.facts.length > 0 && (
              <dl className="mt-6 border-t border-line">
                {u.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-x-4 border-b border-line py-3">
                    <dt className="text-muted">{f.label}</dt>
                    <dd className="font-semibold">{f.url ? <a href={f.url} target="_blank" rel="noreferrer" className="hover:underline">{f.value}</a> : f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <figure className="max-lg:order-first">
            <div data-photo-main className="relative aspect-[4/3] overflow-hidden rounded-[26px] bg-paper-2">
              <Image src={u.photo.src} alt={u.photo.alt} fill priority sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-[13px] text-muted">
              {u.photo.alt}
              {u.photo.credit && <>. Photo: <a href={u.photo.credit.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{u.photo.credit.by}</a>, {u.photo.credit.licence}</>}
            </figcaption>
          </figure>
        </div>
      </header>

      <section id="courses" className="container-x mt-14 scroll-mt-28 md:mt-20">
        <h2 className="text-3xl font-bold sm:text-5xl">Courses</h2>
        <CourseSelect name={u.name} courses={u.courses} />
        {u.fromGuide && <p className="mt-4 text-sm leading-relaxed text-muted">From BEA&apos;s 2026–27 fee guide. Fees and dates change, so check with BEA before you apply.</p>}
        {u.website && u.courseList && (
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {u.partial ? "Some of the courses, from" : "Taken from"} <a href={u.courseList} target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 underline underline-offset-2">the university&apos;s website <ArrowUpRight className="size-3.5" /></a> on {CHECKED}. {u.partial && "There may be more, so ask BEA if yours isn't here. "}Courses, fees and dates change, so check with BEA before you apply.
          </p>
        )}
      </section>

      {more.length > 0 && (
        <section className="container-x mt-20">
          <h2 className="text-2xl font-bold sm:text-3xl">More in {u.country}</h2>
          <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{more.map((m) => <li key={m.slug}><UniversityCard u={m} /></li>)}</ul>
        </section>
      )}
    </div>
  );
}
