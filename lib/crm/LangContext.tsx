"use client";

import { createContext, useContext } from "react";
import { type Lang, t as translate } from "@/lib/crm/i18n";

const LangContext = createContext<Lang>("he");

export function LangProvider({ value, children }: { value: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): Lang {
  return useContext(LangContext);
}

/** מחזיר את הטקסט המתאים לשפה מתוך {he,en} */
type Bilingual = { he: string; en: string };
export type TFn = ((key: string) => string) & {
  lang: Lang;
  pick: (b: Bilingual) => string;
};

/** hook נוח לתרגום בקומפוננטות קליינט: const t = useT(); t("key") או t.pick({he,en}) */
export function useT(): TFn {
  const lang = useContext(LangContext);
  const fn = ((key: string) => translate(lang, key)) as TFn;
  fn.lang = lang;
  fn.pick = (b: Bilingual) => (lang === "he" ? b.he : b.en);
  return fn;
}
