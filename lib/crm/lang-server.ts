import { cookies } from "next/headers";
import { LANG_COOKIE, DEFAULT_LANG, isLang, type Lang } from "@/lib/crm/i18n";

/** קורא את שפת ה-CRM מה-cookie (בשרת). ברירת מחדל: עברית. */
export function getLang(): Lang {
  const v = cookies().get(LANG_COOKIE)?.value;
  return isLang(v) ? v : DEFAULT_LANG;
}
