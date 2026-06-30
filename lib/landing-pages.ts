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
};

export const landingPages: LandingPage[] = [
  {
    slug: "cash-on-cloud",
    title: "Cash On Cloud",
    description:
      "מערכת חכמה ואוטומטית לניהול מזומן לרשתות ולעסקים — פחות טעויות, פחות סיכונים, שליטה מלאה בזמן אמת.",
    tag: "מוצר",
  },
];
