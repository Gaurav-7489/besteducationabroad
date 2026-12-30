import { NextResponse } from "next/server";
import { parseEcb } from "@/lib/discovery/rates";

/** Daily euro reference rates from the European Central Bank, cached for six hours. */
export async function GET() {
  try {
    const res = await fetch("https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml", { next: { revalidate: 21600 }, signal: AbortSignal.timeout(6000) });
    const rates = res.ok ? parseEcb(await res.text()) : null;
    if (rates) return NextResponse.json(rates, { headers: { "Cache-Control": "public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400" } });
  } catch {
    // Falls through: the calculator then asks the student for a rate.
  }
  return NextResponse.json(null, { headers: { "Cache-Control": "no-store" } });
}
