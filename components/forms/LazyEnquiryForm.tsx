"use client";

import { useEffect, useRef, useState } from "react";
import type { EnquiryKind } from "@/lib/smartconnect/types";

type Form = typeof import("./EnquiryForm").default;

/** The enquiry form at the foot of a page. Its code is only fetched as the visitor gets near it. */
export default function LazyEnquiryForm(props: { kind?: EnquiryKind; switchable?: boolean }) {
  const [Form, setForm] = useState<Form | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const load = () => import("./EnquiryForm").then((m) => setForm(() => m.default), () => {});
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        void load();
      },
      { rootMargin: "1000px 0px" },
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className={Form ? undefined : "min-h-[520px]"}>
      {Form && <Form {...props} />}
    </div>
  );
}
