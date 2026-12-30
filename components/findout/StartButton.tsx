"use client";

import { ArrowDown } from "lucide-react";
import { useLenis } from "lenis/react";
import { track } from "@/lib/discovery/track";
import { Button } from "../ui/Button";

export default function StartButton() {
  const lenis = useLenis();
  return (
    <Button
      size="lg"
      variant="sun"
      icon={<ArrowDown className="size-4" />}
      onClick={() => {
        track("Discovery started");
        const el = document.getElementById("tools")!;
        if (lenis) lenis.scrollTo(el, { offset: -100 });
        else el.scrollIntoView();
      }}
    >
      Start exploring
    </Button>
  );
}
