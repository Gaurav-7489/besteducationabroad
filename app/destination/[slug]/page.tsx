import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Search } from "lucide-react";
import Flag from "@/components/Flag";
import JsonLd from "@/components/JsonLd";
import EnquirySection from "@/components/sections/EnquirySection";
import { EnquiryButton } from "@/components/smartconnect/EnquiryButton";
import { Button } from "@/components/ui/Button";
import { ShowMore } from "@/components/ui/ShowMore";
import UniversityCard from "@/components/universities/UniversityCard";
import { search } from "@/lib/discovery/search";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";
import { inCountry } from "@/lib/discovery/universities";
import { destinations } from "@/lib/site";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { countryColour } from "@/lib/spotlight/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return destinations.find((d) => d.slug === slug);
};

export async function generateMetadata(props: Props) {
  const d = await find(props);
  if (!d) return {};
  const n = inCountry(d.country).length;
  return pageMeta(`/destination/${d.slug}`, `Study in ${d.country}${n ? `: ${n} universities and their courses` : ""}`, `${d.tagline} ${d.highlights.join(". ")}. Free guidance from BEA.`, d.image.endsWith(".svg") ? undefined : d.image);
}

const subjects = ["Business", "Nursing", "Engineering", "Information Technology", "Artificial Intelligence", "MBA", "MBBS", "Hospitality", "Tourism", "Economics", "Law", "Psychology", "Design", "Education", "Environment"];

export default async function Country(props: Props) {
  const d = await find(props);
  if (!d) notFound();
  const universities = inCountry(d.country);
  // Only subjects that are really taught there, so every link has results.
  const taught = subjects
    .map((s) => ({ s, n: search(`${s} in ${d.country}`) }))
    .filter(({ n }) => n.kind === "exact" && n.matches[0].courses.length)
    .map(({ s, n }) => ({ s, n: n.matches.length }));
  const others = destinations.filter((x) => x.slug !== d.slug);

  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Destinations", "/destination"], [d.country, `/destination/${d.slug}`])} />
      <header className="px-3 pt-3">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[32px] text-white md:rounded-[40px] lg:grid-cols-2" style={{ backgroundColor: countryColour[d.country] }}>
          <div data-photo-main className="relative aspect-[4/3] overflow-hidden lg:order-last lg:aspect-auto lg:min-h-[600px]">
            <Image src={d.image} alt="" fill priority sizes="(min-width:1024px) 700px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center p-6 pb-8 sm:p-12 lg:p-16">
            <Link href="/destination" className="inline-flex min-h-11 w-fit items-center gap-1.5 text-[15px] text-white/80 hover:text-white"><ArrowLeft className="size-4" /> All destinations</Link>
            <h1 className="mt-3 text-5xl font-bold leading-none sm:text-7xl">
              <Flag country={d.country} size={44} className="mb-5 !block" />
              Study in {d.country}
            </h1>
            <p className="mt-5 max-w-lg text-xl leading-snug text-white/85">{d.tagline}</p>
            <ul className="mt-7 space-y-2.5 text-[17px]">
              {d.highlights.map((h) => <li key={h} className="flex items-start gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-sun" /> {h}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <EnquiryButton enquiry={{ kind: "destination", values: { country: d.country } }} variant="sun" size="lg">Plan {d.country}</EnquiryButton>
              <Button href={whatsappUrl(`Hello BEA, I'd like to study in ${d.country}.`)} variant="outline-light" size="lg">WhatsApp</Button>
            </div>
          </div>
        </div>
      </header>

      {taught.length > 0 && (
        <section className="container-x pt-14 md:pt-20">
          <h2 className="text-2xl font-bold sm:text-3xl">What you can study</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {taught.map(({ s, n }) => (
              <li key={s}>
                <Link href={`/find-out?q=${encodeURIComponent(`${s} in ${d.country}`)}`} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-medium ring-1 ring-line transition-colors hover:bg-sun">
                  <Search aria-hidden className="size-4 text-muted" /> {s} <span className="text-muted">{n}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-x pt-14 md:pt-20">
        {universities.length > 0 ? (
          <>
            <h2 className="text-3xl font-bold sm:text-5xl">{universities.length === 1 ? "University" : `${universities.length} universities`} in {d.country}</h2>
            <ShowMore step={9} className="mt-8 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {universities.map((u) => <li key={u.slug}><UniversityCard u={u} /></li>)}
            </ShowMore>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold sm:text-5xl">Choosing a university in {d.country}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">Tell BEA what you have studied, your budget and the course you want. A counsellor will suggest universities that fit and check your eligibility.</p>
          </>
        )}
      </section>

      <nav aria-label="Other destinations" className="container-x pt-20">
        <h2 className="text-2xl font-bold sm:text-3xl">Other destinations</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/destination/${o.slug}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[15px] font-medium ring-1 ring-line transition-colors hover:bg-sun">
                <Flag country={o.country} round size={26} /> {o.country}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <EnquirySection title={`Ask about ${d.country}`} />
    </>
  );
}
