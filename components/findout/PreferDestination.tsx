"use client";

import { Check, MapPin } from "lucide-react";
import { setProfile, useDiscovery } from "@/lib/discovery/store";
import { Button } from "../ui/Button";

/** Makes this country the one every tool starts from. */
export default function PreferDestination({ slug, country }: { slug: string; country: string }) {
  const on = useDiscovery().profile.destination === slug;
  return <Button variant={on ? "dark" : "sun"} icon={on ? <Check className="size-4" /> : <MapPin className="size-4" />} onClick={() => setProfile({ destination: on ? undefined : slug })}>{on ? `${country} is my destination` : `Choose ${country}`}</Button>;
}
