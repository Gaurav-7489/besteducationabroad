import CompareTable from "@/components/findout/CompareTable";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/compare", "Compare universities side by side", "Put up to three universities next to each other: fees, entry rules, dates and scholarships.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Compare universities", "/find-out/compare"])} />
      <ToolHeader title="Compare universities" intro="Put up to three universities next to each other: fees, entry rules, dates and scholarships." />
      <CompareTable />
    </>
  );
}
