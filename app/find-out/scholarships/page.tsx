import ScholarshipList from "@/components/findout/ScholarshipList";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/scholarships", "Scholarships to study abroad", "Scholarships and discounts we could trace to an official page, with who can get them.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Find scholarships", "/find-out/scholarships"])} />
      <ToolHeader title="Find scholarships" intro="Scholarships and discounts we could trace to an official page, with who can get them." />
      <ScholarshipList />
    </>
  );
}
