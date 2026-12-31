import { destinations, universities } from "@/lib/site";
import DestinationBento from "../DestinationBento";

/** Study destinations on the home page, in BEA's order. */
export default function DestinationsStrip() {
  return (
    <DestinationBento
      destinations={destinations.map(({ slug, country, image }) => ({ slug, country, image, count: universities.filter((u) => u.country === country).length }))}
    />
  );
}
