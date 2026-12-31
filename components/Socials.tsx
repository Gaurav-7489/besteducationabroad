"use client";

import clsx from "clsx";
import * as motion from "motion/react-m";
import { socials } from "@/lib/nav";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import { FacebookLogo, InstagramLogo, WhatsappLogo, YoutubeLogo } from "./brandLogos";

export function Socials({ className, size = "size-6" }: { className?: string; size?: string }) {
  const items = [
    { href: socials.instagram, label: "Instagram", Icon: InstagramLogo },
    { href: whatsappHello(), label: "WhatsApp", Icon: WhatsappLogo },
    { href: socials.facebook, label: "Facebook", Icon: FacebookLogo },
    { href: socials.youtube, label: "YouTube", Icon: YoutubeLogo },
  ];
  return (
    <div className={clsx("flex items-center gap-1", className)}>
      {items.map(({ href, label, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          whileHover={{ y: -2, scale: 1.08 }}
          whileTap={{ scale: 0.9 }}
          className="inline-flex size-11 items-center justify-center rounded-full"
        >
          <Icon className={size} />
        </motion.a>
      ))}
    </div>
  );
}
