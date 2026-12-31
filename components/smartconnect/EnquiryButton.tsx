"use client";

import { openEnquiry } from "@/lib/smartconnect/context";
import type { EnquiryRequest } from "@/lib/smartconnect/types";
import { Button } from "../ui/Button";

/** A site button that opens an enquiry with what we already know filled in. */
export function EnquiryButton({ enquiry, ...button }: { enquiry: EnquiryRequest } & Omit<React.ComponentProps<typeof Button>, "href" | "onClick" | "type">) {
  return <Button {...button} onClick={() => openEnquiry(enquiry)} />;
}
