"use client";

import Script from "next/script";
import { Globe2, Languages } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import languages from "@/lib/languages.json";
import PickerSheet from "./ui/PickerSheet";

// The same Google Translate service the current site uses, behind a searchable flag picker.
type Lang = { code: string; name: string; flag: string | null };
const LANGS = languages as Lang[];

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

function LangFlag({ flag, size = 28 }: { flag: string | null; size?: number }) {
  return flag ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/flags/round/${flag}.webp`} alt="" width={size} height={size} loading="lazy" decoding="async" className="shrink-0 rounded-full shadow-[0_0_0_1px_rgba(13,13,15,0.12)]" />
  ) : (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-paper-2 text-muted" style={{ width: size, height: size }}>
      <Globe2 className="size-4" />
    </span>
  );
}

export default function LanguageSwitcher({ dark }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const c = currentLang();
    setLang(c);
    // Only fetch Google's script when it's needed: a non-English choice is active, or the picker was opened.
    if (c !== "en") setLoad(true);
    window.googleTranslateElementInit = () => {
      if (window.google) new window.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
  }, []);

  const current = LANGS.find((l) => l.code === lang) ?? LANGS.find((l) => l.code === "en")!;

  const options = useMemo(() => {
    const en = LANGS.find((l) => l.code === "en")!;
    const rest = LANGS.filter((l) => l.code !== "en");
    return [en, ...rest].map((l) => ({ value: l.code, label: l.name, hint: l.code, visual: <LangFlag flag={l.flag} size={30} /> }));
  }, []);

  const choose = (code: string) => {
    const host = location.hostname;
    const val = code === "en" ? "" : `/en/${code}`;
    const exp = code === "en" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
    document.cookie = `googtrans=${val}; path=/; SameSite=Lax${exp}`;
    document.cookie = `googtrans=${val}; path=/; domain=.${host}; SameSite=Lax${exp}`;
    location.reload();
  };

  return (
    <div className="notranslate">
      <div id="google_translate_element" />
      {load && <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="lazyOnload" />}
      <button
        onClick={() => {
          setLoad(true);
          setOpen(true);
        }}
        aria-label={`Language: ${current.name}. Change language`}
        className={clsx(
          "inline-flex h-10 items-center gap-1.5 rounded-full pl-1.5 pr-3 text-base font-medium transition-colors",
          dark ? "text-white hover:bg-white/15" : "text-ink/80 hover:bg-ink/5",
        )}
      >
        {lang === "en" ? <Languages className="ml-1 size-4" /> : <LangFlag flag={current.flag} size={24} />}
        <span className="uppercase">{lang.split("-")[0]}</span>
      </button>
      <PickerSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Choose your language"
        options={options}
        value={lang}
        onSelect={choose}
        searchable
        searchPlaceholder={`Search ${LANGS.length} languages`}
        columns={2}
      />
    </div>
  );
}
