import Roadmap from "@/components/findout/Roadmap";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/roadmap", "Your study abroad roadmap", "Eight steps from first ideas to a finished application. It fills in as you use the tools.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["My study roadmap", "/find-out/roadmap"])} />
      <ToolHeader title="My study roadmap" intro="Eight steps from first ideas to a finished application. It fills in as you use the tools." />
      <Roadmap />
    </>
  );
}
