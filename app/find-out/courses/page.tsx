import CourseFinder from "@/components/findout/CourseFinder";
import ToolHeader from "@/components/findout/ToolHeader";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, pageMeta } from "@/lib/discovery/seo";

export const metadata = pageMeta("/find-out/courses", "Find a course abroad", "Pick a subject and see who teaches it, how long it takes, what it costs and what you need to get in.");

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs(["Home", "/"], ["Find Out", "/find-out"], ["Find my course", "/find-out/courses"])} />
      <ToolHeader title="Find my course" intro="Pick a subject and see who teaches it, how long it takes, what it costs and what you need to get in." />
      <CourseFinder />
    </>
  );
}
