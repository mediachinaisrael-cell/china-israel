/**
 * מרשם דפי הנחיתה.
 * כל דף נחיתה חדש שתיצרו תחת app/lp/<slug>/page.tsx —
 * הוסיפו אותו כאן כדי שיופיע אוטומטית בעמוד הראשי.
 */
export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  /** תגית קצרה לקטגוריה (קמפיין / מוצר / אירוע וכו') */
  tag?: string;
  /**
   * מקור שמגיע מטופס ליד של מטא (Instant Form) ולא מדף נחיתה שלנו.
   * מופיע כטאב מקור ב-CRM לסינון לידים, אבל לא בתפריט "דפי הנחיתה"
   * (אין לו /lp/<slug> — קישור לשם היה נשבר).
   */
  formOnly?: boolean;
};

export const landingPages: LandingPage[] = [
  {
    slug: "cash-on-cloud",
    title: "Cash On Cloud",
    description:
      "מערכת חכמה ואוטומטית לניהול מזומן לרשתות ולעסקים — פחות טעויות, פחות סיכונים, שליטה מלאה בזמן אמת.",
    tag: "מוצר",
  },
  {
    slug: "digital-signage",
    title: "מסכי פרסום חכמים",
    description:
      "מסכי פרסום דיגיטליים בכל גודל וצורה, עם תוכנת ניהול תוכן מרחוק לכל המסכים בעסק במקביל.",
    tag: "מוצר",
  },
  {
    slug: "voiceback-ai",
    title: "VoiceBack.AI",
    description:
      "נציג שירות ומכירות חכם מבוסס בינה מלאכותית, שמתחבר למידע ולמערכות של העסק ועונה ללקוחות 24/7.",
    tag: "מוצר",
  },
  {
    slug: "pos-london",
    title: "POS London / B2B Leads",
    description:
      "לידי B2B לספקי תוכנה בלונדון (HANASIS POS) — נכנסים אוטומטית מטופס הליד של מטא (Instant Form).",
    tag: "קמפיין",
    formOnly: true,
  },
];
