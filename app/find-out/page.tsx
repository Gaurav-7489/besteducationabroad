import JsonLd from "@/components/JsonLd";
import SmartSearch from "@/components/universities/SmartSearch";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out", "Find Out: search universities and courses", "Search courses at universities in Finland, Italy, Ireland, Japan, Canada and more, and see which ones BEA recommends.");

export default function FindOut() {
  return (
    <div className="container-x pb-28 pt-12 md:pt-20">
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"])} />
      <h1 className="text-center text-5xl font-bold leading-none sm:text-7xl">What do you want to study?</h1>
      <SmartSearch />
    </div>
  );
}
