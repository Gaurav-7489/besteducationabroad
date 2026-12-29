"use client";

import clsx from "clsx";
import { openEnquiry } from "@/lib/smartconnect/context";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { Button } from "../ui/Button";

/** A site button that opens an enquiry with what we already know filled in. */
export function EnquiryButton({ enquiry, ...button }: { enquiry: EnquiryRequest } & Omit<React.ComponentProps<typeof Button>, "href" | "onClick" | "type">) {
  return <Button {...button} onClick={() => openEnquiry(enquiry)} />;
}

/** Makes a whole existing card open an enquiry without changing how it looks. The card must be `relative`. */
export function EnquiryOverlay({ enquiry, label, className }: { enquiry: EnquiryRequest; label: string; className?: string }) {
  return <button type="button" aria-label={label} onClick={() => openEnquiry(enquiry)} className={clsx("absolute inset-0 z-10 cursor-pointer rounded-[inherit]", className)} />;
}
