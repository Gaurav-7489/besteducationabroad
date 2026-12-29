"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onOpenEnquiry, sourceName } from "@/lib/smartconnect/context";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";

type Sheet = typeof import("./EnquirySheet").default;

/** Listens for enquiry requests from anywhere on the site and loads the sheet the first time one arrives. */
export default function SmartConnect() {
  const pathname = usePathname();
  const [request, setRequest] = useState<(EnquiryRequest & { source: string; id: number }) | null>(null);
  const [Sheet, setSheet] = useState<Sheet | null>(null);
  const [failed, setFailed] = useState(false);
  const count = useRef(0);

  useEffect(
    () =>
      onOpenEnquiry((r) => {
        setFailed(false);
        setRequest({ ...r, source: sourceName(pathname, r.source), id: ++count.current });
        import("./EnquirySheet").then(
          (m) => setSheet(() => m.default),
          () => {
            setRequest(null);
            setFailed(true);
          },
        );
      }),
    [pathname],
  );

  // Back or forward while the sheet is open.
  useEffect(() => setRequest(null), [pathname]);

  if (request && Sheet) return <Sheet key={request.id} request={request} onClosed={() => setRequest(null)} />;
  if (!failed) return null;
  return (
    <div role="alert" className="fixed inset-x-3 bottom-3 z-[86] mx-auto flex max-w-lg flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-ink px-5 py-4 text-sm text-paper shadow-2xl">
      <span className="flex-1">The enquiry card couldn&apos;t load. Check your connection and try again.</span>
      <a href={whatsappHello()} target="_blank" rel="noreferrer" className="font-bold text-sun underline underline-offset-4">
        WhatsApp BEA
      </a>
      <button type="button" onClick={() => setFailed(false)} className="underline underline-offset-4">
        Dismiss
      </button>
    </div>
  );
}
