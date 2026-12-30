import { readSpotlight } from "@/lib/spotlight/store";
import SpotlightPanel from "./SpotlightPanel";

/** Weekly featured country. Saving in the editor rebuilds the pages that use it. */
export default async function Spotlight() {
  return <SpotlightPanel content={await readSpotlight()} />;
}
