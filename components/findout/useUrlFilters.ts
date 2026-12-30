"use client";

import { useEffect, useState } from "react";
import { useDiscovery, useReady } from "@/lib/discovery/store";
import type { Profile } from "@/lib/discovery/profile";

/**
 * Filters kept in the address, so a result can be shared or linked to.
 * With nothing in the address they start from the student's preferences.
 */
export function useUrlFilters<K extends string>(keys: readonly K[], fromProfile: (p: Profile) => Partial<Record<K, string>>) {
  const ready = useReady();
  const { profile } = useDiscovery();
  const [filters, setAll] = useState<Partial<Record<K, string>>>({});
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams(window.location.search);
    const url = Object.fromEntries(keys.flatMap((k) => (q.get(k) ? [[k, q.get(k)!.slice(0, 80)]] : []))) as Partial<Record<K, string>>;
    setAll(Object.keys(url).length ? url : fromProfile(profile));
    // Only once: afterwards the student is in control.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);
  const write = (next: Partial<Record<K, string>>) => {
    setAll(next);
    const q = new URLSearchParams(Object.entries(next).filter(([, v]) => v) as [string, string][]);
    window.history.replaceState(null, "", `${window.location.pathname}${q.size ? `?${q}` : ""}`);
  };
  return { filters, set: (patch: Partial<Record<K, string | undefined>>) => write(Object.fromEntries(Object.entries({ ...filters, ...patch }).filter(([, v]) => v)) as Partial<Record<K, string>>), clear: () => write({}) };
}
