"use client";

import { useEffect, useState } from "react";
import type { EnquiryDocument } from "@/lib/smartconnect/templates";

export type Card = { status: "loading" } | { status: "error" } | { status: "ready"; file: File; url: string };

/** Draws the card for a document and keeps it only while it is on screen. */
export function useCard(doc: EnquiryDocument): [Card, () => void] {
  const [card, setCard] = useState<Card>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    let url = "";
    setCard({ status: "loading" });
    import("@/lib/smartconnect/card/render")
      .then((m) => m.renderCard(doc))
      .then((file) => {
        if (!live) return;
        url = URL.createObjectURL(file);
        setCard({ status: "ready", file, url });
      })
      .catch(() => live && setCard({ status: "error" }));
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [doc, attempt]);

  return [card, () => setAttempt((n) => n + 1)];
}
