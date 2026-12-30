import UniversityFinder from "@/components/findout/UniversityFinder";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/universities", "Find my university abroad", "Search and filter universities by country, degree, field, fee and application dates. Save the ones you like.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Find my university", "/find-out/universities"])} />
      <ToolHeader title="Find my university" intro="Search and filter universities by country, degree, field, fee and application dates. Save the ones you like." />
      <UniversityFinder />
    </>
  );
}
