"use client";

import Script from "next/script";
import { AnimatePresence, motion } from "motion/react";
import { Check, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

// Same Google Translate service the current site uses, behind a cleaner picker.
const LANGS = [
  ["en", "English"], ["hi", "हिन्दी"], ["fi", "Suomi"], ["sv", "Svenska"], ["ja", "日本語"],
  ["pa", "ਪੰਜਾਬੀ"], ["bn", "বাংলা"], ["mr", "मराठी"], ["gu", "ગુજરાતી"], ["ta", "தமிழ்"],
  ["te", "తెలుగు"], ["ur", "اردو"], ["ar", "العربية"], ["fr", "Français"], ["de", "Deutsch"], ["es", "Español"],
] as const;

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate: { TranslateElement: new (o: object, id: string) => unknown } };
  }
}

function currentLang() {
  if (typeof document === "undefined") return "en";
  const m = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
  return m?.[1] ?? "en";
}

export default function LanguageSwitcher({ dark }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLang(currentLang());
    window.googleTranslateElementInit = () => {
      if (window.google) new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const choose = (code: string) => {
    const host = location.hostname;
    const val = code === "en" ? "" : `/en/${code}`;
    const exp = code === "en" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
    document.cookie = `googtrans=${val}; path=/${exp}`;
    document.cookie = `googtrans=${val}; path=/; domain=.${host}${exp}`;
    location.reload();
  };

  return (
    <div ref={ref} className="relative">
      <div id="google_translate_element" />
      <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="lazyOnload" />
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Change language"
        className={clsx(
          "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm transition-colors notranslate",
          dark ? "text-white/80 hover:bg-white/10" : "text-ink/80 hover:bg-ink/5",
        )}
      >
        <Languages className="size-4" />
        <span className="uppercase">{lang}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="notranslate absolute right-0 top-12 z-50 max-h-80 w-48 origin-top-right overflow-auto rounded-2xl border border-line bg-paper p-1.5 text-ink shadow-xl shadow-black/10"
          >
            {LANGS.map(([code, label]) => (
              <li key={code}>
                <button
                  onClick={() => choose(code)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-ink/5"
                >
                  {label}
                  {lang === code && <Check className="size-4 text-leaf" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
