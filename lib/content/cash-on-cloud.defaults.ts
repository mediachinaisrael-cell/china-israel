/**
 * ברירת המחדל הקבועה של תוכן דף cash-on-cloud — זה מה שהדף מציג אם לא
 * ערכו שום דבר ב-/crm/content. עריכה ב-CRM שומרת שינויים חלקיים ב-DB
 * (lib/crm/content.ts); mergeContent() ממזג אותם על גבי הברירת מחדל הזו.
 */

export type PageContent = {
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  heroSubheadline: string;
  /** תמיד באורך 5 — האייקונים נשארים קבועים בקוד, רק הטקסט ניתן לעריכה */
  problems: string[];
  /** תמיד באורך 4 */
  steps: { title: string; text: string }[];
  /** תמיד באורך 6 */
  whyUs: string[];
  /** תמיד באורך 6 */
  results: string[];
  /** היסט תמונת המוצר בהירו, בפיקסלים — רלוונטי רק ממסך lg ומעלה (במובייל התמונה ממורכזת) */
  heroImagePosition: { x: number; y: number };
  images: {
    /** אם קיים, מחליף את התמונה הראשונה מ-public/images/product בהירו */
    heroOverride: string | null;
    /** אם לא ריק, מחליף לגמרי את listImages("product") */
    product: string[];
    /** אם לא ריק, מחליף לגמרי את listImages("installations") */
    installations: string[];
    /** אם לא ריק, מחליף לגמרי את listImages("client-logos") */
    clientLogos: string[];
  };
};

export type PartialPageContent = Partial<Omit<PageContent, "images" | "heroImagePosition">> & {
  images?: Partial<PageContent["images"]>;
  heroImagePosition?: Partial<PageContent["heroImagePosition"]>;
};

export const DEFAULT_CONTENT: PageContent = {
  heroHeadlineLine1: "צמצמו טעויות, חסכו זמן,",
  heroHeadlineLine2: "ושלטו במזומן בכל סניף.",
  heroSubheadline:
    "היא מערכת אוטומטית לניהול מזומן לרשתות ולעסקים — קולטת ומאמתת כל שטר, מתעדת כל פעולה בזמן אמת, ושומרת את הכסף במקום בטוח עד לפינוי.",
  problems: [
    "טעויות בספירת מזומן ידנית",
    "חשיפה לגניבות פנים וחוץ",
    "בזבוז זמן יקר של עובדים ומנהלים",
    "חוסר שליטה על תנועת המזומן",
    "עלויות תפעול גבוהות בטיפול במזומן",
  ],
  steps: [
    { title: "הפקדה", text: "העובד מכניס את המזומן לעמדה בלחיצת כפתור — פשוט ומהיר." },
    { title: "אימות", text: "המערכת סופרת ומאמתת כל שטר באופן אוטומטי, ללא טעויות." },
    { title: "תיעוד", text: "כל פעולה נרשמת בזמן אמת: סכום, עובד, שעה וסניף." },
    { title: "אבטחה", text: "הכסף נשמר במקום נעול ובטוח עד לפינוי, בגישה למורשים בלבד." },
  ],
  whyUs: [
    "ייעוץ מקצועי והתאמת הפתרון לעסק",
    "התקנה והטמעה באתר הלקוח",
    "אינטגרציה עם המערכות הקיימות",
    "הדרכת עובדים מלאה",
    "שירות ותמיכה בישראל",
    "ליווי צמוד גם לאחר ההתקנה",
  ],
  results: [
    "פחות טעויות",
    "פחות סיכוני גניבה",
    "פחות זמן על טיפול במזומן",
    "יותר שליטה ובקרה",
    "תהליך עבודה יעיל יותר",
    "חיסכון בעלויות תפעול",
  ],
  // תואם למיקום שכבר סוכם עליו קודם ידנית (translate-x-32 = 8rem = 128px, בלי היסט אנכי)
  heroImagePosition: { x: 128, y: 0 },
  images: {
    heroOverride: null,
    product: [],
    installations: [],
    clientLogos: [],
  },
};

/** ממזג תוכן חלקי מה-DB על גבי ברירת המחדל — שדה-שדה, לא deep-merge מסובך */
export function mergeContent(db: PartialPageContent): PageContent {
  return {
    heroHeadlineLine1: db.heroHeadlineLine1 ?? DEFAULT_CONTENT.heroHeadlineLine1,
    heroHeadlineLine2: db.heroHeadlineLine2 ?? DEFAULT_CONTENT.heroHeadlineLine2,
    heroSubheadline: db.heroSubheadline ?? DEFAULT_CONTENT.heroSubheadline,
    problems: db.problems ?? DEFAULT_CONTENT.problems,
    steps: db.steps ?? DEFAULT_CONTENT.steps,
    whyUs: db.whyUs ?? DEFAULT_CONTENT.whyUs,
    results: db.results ?? DEFAULT_CONTENT.results,
    heroImagePosition: {
      x: db.heroImagePosition?.x ?? DEFAULT_CONTENT.heroImagePosition.x,
      y: db.heroImagePosition?.y ?? DEFAULT_CONTENT.heroImagePosition.y,
    },
    images: {
      heroOverride: db.images?.heroOverride ?? DEFAULT_CONTENT.images.heroOverride,
      product: db.images?.product ?? DEFAULT_CONTENT.images.product,
      installations: db.images?.installations ?? DEFAULT_CONTENT.images.installations,
      clientLogos: db.images?.clientLogos ?? DEFAULT_CONTENT.images.clientLogos,
    },
  };
}
