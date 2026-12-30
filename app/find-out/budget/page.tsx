import BudgetPlanner from "@/components/findout/BudgetPlanner";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/budget", "Study abroad budget calculator", "Add up tuition, living costs and travel for the first year and the whole degree, in euros and rupees.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Calculate my budget", "/find-out/budget"])} />
      <ToolHeader title="Calculate my budget" intro="Add up tuition, living costs and travel for the first year and the whole degree, in euros and rupees." />
      <BudgetPlanner />
    </>
  );
}
