import EligibilityCheck from "@/components/findout/EligibilityCheck";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/eligibility", "Check your eligibility to study abroad", "Answer six questions. We compare them with the entry rules a university publishes and explain every point.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Check my eligibility", "/find-out/eligibility"])} />
      <ToolHeader title="Check my eligibility" intro="Answer six questions. We compare them with the entry rules a university publishes and explain every point." />
      <EligibilityCheck />
    </>
  );
}
