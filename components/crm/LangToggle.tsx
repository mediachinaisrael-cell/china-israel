"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/lib/crm/LangContext";
import type { Lang } from "@/lib/crm/i18n";

/** כפתור החלפת שפה עם דגלים: 🇮🇱 עברית / 🇬🇧 English. שומר ב-cookie ומרענן. */
export default function LangToggle() {
  const router = useRouter();
  const current = useLang();
  const [busy, setBusy] = useState(false);

  async function setLang(lang: Lang) {
    if (lang === current || busy) return;
    setBusy(true);
    try {
      await fetch("/api/crm-lang", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang }),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  const btn = (lang: Lang, flag: string, label: string) => {
    const active = current === lang;
    return (
      <button
        type="button"
        onClick={() => setLang(lang)}
        disabled={busy}
        aria-pressed={active}
        title={label}
        className={`inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 text-sm font-semibold transition-colors ${
          active
            ? "bg-crm-accent-soft text-crm-accent ring-1 ring-crm-accent"
            : "text-slate-500 hover:bg-slate-100"
        }`}
      >
        <span className="text-base leading-none" aria-hidden="true">{flag}</span>
        <span className="hidden sm:inline">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex items-center gap-1">
      {btn("he", "🇮🇱", "עברית")}
      {btn("en", "🇬🇧", "EN")}
    </div>
  );
}
