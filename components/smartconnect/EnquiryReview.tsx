"use client";

import { motion } from "motion/react";
import { ChevronDown, Download, Loader2, Mail, PencilLine, Phone, Share2 } from "lucide-react";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { bea, PRIVACY_NOTE } from "@/lib/smartconnect/config";
import { emailUrl } from "@/lib/smartconnect/email";
import { plainMessage, whatsappMessage } from "@/lib/smartconnect/message";
import { buildDocument } from "@/lib/smartconnect/templates";
import type { Enquiry, EnquiryMeta } from "@/lib/smartconnect/types";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { play } from "@/lib/sound";
import { WhatsappIcon } from "../icons";
import { useCard } from "./useCard";

const ease = [0.16, 1, 0.3, 1] as const;
const rise = (i: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease, delay: 0.08 + i * 0.07 } });

const big = "inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full px-5 text-base font-bold transition-[transform,background-color] duration-200 active:scale-[0.98]";
const small = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-2 text-sm font-medium ring-1 ring-line transition-colors hover:bg-paper-2 active:scale-[0.98]";

/** Last step: shows exactly what will be shared, then lets the visitor send it. The site itself never sends anything. */
export default function EnquiryReview({ enquiry, meta, onEdit }: { enquiry: Enquiry; meta: EnquiryMeta; onEdit: () => void }) {
  // The parent validates on every render, so compare by content: the card is only redrawn when something changed.
  const content = JSON.stringify(enquiry);
  const doc = useMemo(() => buildDocument(JSON.parse(content) as Enquiry, meta), [content, meta]);
  const [card, retry] = useCard(doc);
  const [status, setStatus] = useState("");
  const [sharing, setSharing] = useState(false);

  const file = card.status === "ready" ? card.file : undefined;
  const canShare = !!file && typeof navigator.share === "function" && !!navigator.canShare?.({ files: [file] });

  const share = async () => {
    if (!file || sharing) return;
    setSharing(true);
    setStatus("");
    try {
      // Called straight from the tap, with the image already made, as browsers require.
      await navigator.share({ files: [file], title: "BEA education enquiry", text: `My enquiry for Best Education Abroad. Reference: ${doc.reference}` });
      setStatus("Handed to the app you chose. Check there that it went to BEA.");
    } catch (e) {
      setStatus((e as Error).name === "AbortError" ? "Sharing was cancelled. Your card is still here." : "Your browser couldn't open the sharing menu. Download the card or send it as text instead.");
    } finally {
      setSharing(false);
    }
  };

  const whatsapp = (
    <a
      href={whatsappUrl(whatsappMessage(doc))}
      target="_blank"
      rel="noreferrer"
      onClick={() => setStatus("WhatsApp opens with your enquiry written out. Press Send there to reach BEA.")}
      className={clsx(big, canShare ? "bg-white ring-1 ring-line hover:bg-paper-2" : "bg-[#25D366] text-ink hover:bg-[#1fc25c]")}
    >
      <WhatsappIcon className={clsx("size-5", canShare && "text-[#1da851]")} /> {canShare ? "Send as text on WhatsApp" : "Continue on WhatsApp"}
    </a>
  );

  return (
    <div data-lenis-prevent className="overflow-y-auto overscroll-contain px-5 pt-4 sm:px-8 sm:pt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto_auto_1fr] lg:gap-x-10 lg:p-0 lg:pr-10">
      <motion.header {...rise(0)} className="lg:col-start-2 lg:pt-10">
        <h2 id="smartconnect-title" className="text-balance pr-12 text-2xl font-bold leading-tight sm:text-3xl">
          Your enquiry card is ready
        </h2>
        <p className="mt-2 text-[15px] text-muted">Check the details, then send it to BEA. Nothing has been sent yet.</p>
      </motion.header>

      {/* The real image, exactly as it will be shared */}
      <div data-lenis-prevent className="mt-5 lg:sticky lg:top-0 lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:h-[min(94dvh,860px)] lg:overflow-y-auto lg:bg-paper-2 lg:p-8">
        {card.status === "ready" ? (
          <motion.div
            key={card.url}
            initial={{ opacity: 0, clipPath: "inset(6% 5% 6% 5% round 24px)", y: 16 }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)", y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="overflow-hidden rounded-2xl border border-line"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.url} alt={`Enquiry card ${doc.reference}. The same details are written out under "Read as text".`} className="block h-auto w-full" />
          </motion.div>
        ) : (
          <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-8 text-center ring-1 ring-line">
            {card.status === "loading" ? (
              <>
                <Loader2 className="size-6 animate-spin text-muted" />
                <p className="text-sm text-muted">Making your enquiry card</p>
              </>
            ) : (
              <>
                <p className="max-w-xs text-[15px]">The card image couldn&apos;t be made on this device. You can still send your enquiry as text.</p>
                <button type="button" onClick={retry} className={small}>
                  Try again
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Phones: stays within reach at the bottom while the card scrolls */}
      <motion.div {...rise(1)} className="sticky bottom-0 z-10 -mx-5 space-y-2.5 bg-paper px-5 pb-3 pt-4 sm:-mx-8 sm:px-8 lg:static lg:col-start-2 lg:mx-0 lg:mt-3 lg:px-0">
        {canShare && (
          <button
            type="button"
            onClick={() => {
              play("select");
              void share();
            }}
            disabled={sharing}
            className={clsx(big, "bg-ink text-paper hover:bg-ink-2 disabled:opacity-60")}
          >
            <Share2 className="size-5" /> Share enquiry card
          </button>
        )}
        {whatsapp}
        <p role="status" className={clsx("text-sm font-medium", !status && "sr-only")}>
          {status || (card.status === "ready" ? "Your enquiry card is ready." : "")}
        </p>
      </motion.div>

      <motion.div {...rise(2)} className="space-y-5 pb-7 pt-1 lg:col-start-2 lg:pb-10">
        {canShare ? (
          <p className="text-sm leading-relaxed text-muted">
            In the sharing menu choose WhatsApp, pick BEA ({bea.phoneDisplay}) and press Send. If BEA isn&apos;t in your chats yet, send the text first to start one.
          </p>
        ) : (
          card.status === "ready" && (
            <div className="rounded-2xl bg-white p-5 text-sm leading-relaxed ring-1 ring-line">
              <p className="font-bold">To send the card as an image</p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted">
                <li>Download the PNG below.</li>
                <li>Open the BEA chat with the WhatsApp button.</li>
                <li>Attach the downloaded card and press Send.</li>
              </ol>
            </div>
          )
        )}

        <div className="grid grid-cols-2 gap-2.5">
          {file && card.status === "ready" ? (
            <a href={card.url} download={file.name} onClick={() => setStatus("Card downloaded. If you can't find it, press and hold the card to save it.")} className={small}>
              <Download className="size-4" /> Download PNG
            </a>
          ) : (
            <span aria-disabled className={clsx(small, "pointer-events-none opacity-50")}>
              <Download className="size-4" /> Download PNG
            </span>
          )}
          <button type="button" onClick={onEdit} className={small}>
            <PencilLine className="size-4" /> Edit details
          </button>
          <a href={emailUrl(doc)} onClick={() => setStatus("Your email app opens with the enquiry written out. Attach the downloaded card if you'd like to include it.")} className={small}>
            <Mail className="size-4" /> Email BEA
          </a>
          <a href={bea.phoneHref} className={small}>
            <Phone className="size-4" /> Call BEA
          </a>
        </div>

        <details className="group rounded-2xl bg-white ring-1 ring-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 text-sm font-medium [&::-webkit-details-marker]:hidden">
            Read as text <ChevronDown aria-hidden className="size-4 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <p className="whitespace-pre-wrap px-5 pb-5 text-sm leading-relaxed text-muted [overflow-wrap:anywhere]">{plainMessage(doc)}</p>
        </details>

        <p className="text-xs leading-relaxed text-muted">{PRIVACY_NOTE}</p>
      </motion.div>
    </div>
  );
}
