"use client";

import { useEffect } from "react";
import { track, type DiscoveryEvent } from "@/lib/discovery/track";

export default function Opened({ event, data }: { event: DiscoveryEvent; data?: Record<string, string> }) {
  useEffect(() => track(event, data), [event]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
