"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScrollLock } from "@/lib/scrollLock";
import { startingValues } from "@/lib/smartconnect/context";
import { kindChoices, kindTitles } from "@/lib/smartconnect/forms";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { play } from "@/lib/sound";
import EnquiryForm from "../forms/EnquiryForm";
import { useDialog } from "../ui/useDialog";

/** The popup with the enquiry form, opened from buttons and cards. Bottom sheet on phones, centred dialog above that. */
export default function EnquirySheet({ request, onClosed }: { request: EnquiryRequest; onClosed: () => void }) {
  const [kind, setKind] = useState(request.kind);
  const [initial] = useState(() => startingValues(request));
  const panel = useRef<HTMLDivElement>(null);

  const close = () => {
    play("close");
    onClosed();
  };
  useDialog(panel, true, close);
  useScrollLock(true);

  useEffect(() => {
    play("pop");
  }, []);

  return (
          <div className="fade-in fixed inset-0 z-[86] flex items-end justify-center sm:items-center sm:p-5">
            <div aria-hidden onClick={close} className="absolute inset-0 bg-ink/65" />
            <div
              ref={panel}
              tabIndex={-1}
              role="dialog"
              aria-modal
              aria-labelledby="smartconnect-title"
              className="sheet-in relative flex max-h-[94dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-paper shadow-2xl outline-none sm:max-w-2xl sm:rounded-[32px]"
            >
              <div aria-hidden className="mx-auto mt-2.5 h-1.5 w-10 shrink-0 rounded-full bg-ink/15 sm:hidden" />
              <button type="button" onClick={close} aria-label="Close" className="absolute right-3 top-3 z-20 inline-flex size-11 items-center justify-center rounded-full bg-paper transition hover:rotate-90 hover:bg-paper-2 sm:right-4 sm:top-4">
                <X className="size-5" />
              </button>

              <div className="overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-9 sm:pb-9 sm:pt-8">
                <h2 id="smartconnect-title" className="mb-6 pr-12 text-2xl font-bold leading-tight sm:text-3xl">
                  {kindTitles[kind]}
                </h2>
                <EnquiryForm
                  kind={request.kind}
                  initial={initial}
                  switchable={request.kind !== "partnership" && kindChoices.some((k) => k.kind === request.kind)}
                  onChange={setKind}
                />
              </div>
            </div>
          </div>
  );
}
