"use client";

import { useEffect, useState } from "react";
import type { Rates } from "@/lib/discovery/rates";

let cache: Promise<Rates | null> | undefined;
const get = () =>
  (cache ??= fetch("/api/rates")
    .then((r) => (r.ok ? (r.json() as Promise<Rates>) : null))
    .catch(() => null));

/** undefined while loading, null when no published rate could be fetched. */
export function useRates(): Rates | null | undefined {
  const [rates, set] = useState<Rates | null>();
  useEffect(() => {
    let on = true;
    get().then((r) => on && set(r));
    return () => {
      on = false;
    };
  }, []);
  return rates;
}
