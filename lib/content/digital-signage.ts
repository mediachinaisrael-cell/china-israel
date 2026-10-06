/**
 * תוכן דף הנחיתה של מסכי הפרסום — כל המפרטים כאן מבוססים על התוכן האמיתי
 * שמופיע בדפי המוצר ב-chinaisraelgroup.com (לא מומצא). ראו CLAUDE.md.
 */

export type ScreenType = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  sizes: string;
  useCase: string;
  specs: string[];
};

export const SCREEN_TYPES: ScreenType[] = [
  {
    slug: "counter",
    name: "מסך פרסום דלפקי",
    tagline: "לדלפק הקבלה או הקופה",
    image: "/images/signage/screens/01-counter-display.png",
    sizes: '10.1" – 15.6"',
    useCase: "מתאים למקומות קטנים, בדרך כלל להרצת פרסומות או מועדון לקוחות.",
    specs: [
      'גדלים: 10.1" או 15.6"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע (Touch)",
    ],
  },
  {
    slug: "wall",
    name: "מסך חכם לקיר",
    tagline: "מכל גודל, לכל חלל",
    image: "/images/signage/screens/02-wall-mounted.png",
    sizes: '10.1" – 98"',
    useCase: "מתאים לכל עסק, בדרך כלל להרצת פרסומות ותכני אתרים.",
    specs: [
      'גדלים: 10.1" ועד מסכי ענק של 98"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע, גימור שטוח ללא מסגרת בולטת, זכוכית מחוסמת",
      "בנוי לעבודה אינטנסיבית 24/7, כ-50,000 שעות חיים",
    ],
  },
  {
    slug: "kiosk",
    name: "עמדת מידע",
    tagline: "עומדת ברצפה, פונה ללקוח",
    image: "/images/signage/screens/03-info-kiosk.png",
    sizes: '32" – 65"',
    useCase: "מתאים לכל עסק, בדרך כלל משמש כעמדת מידע ללקוחות.",
    specs: [
      'גדלים: 32" עד 65"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע, גימור שטוח ללא מסגרת בולטת, זכוכית גרילה",
      "בנוי לעבודה אינטנסיבית 24/7, כ-50,000 שעות חיים",
    ],
  },
  {
    slug: "poster",
    name: "פוסטר דיגיטלי",
    tagline: "נייד וקל להזזה",
    image: "/images/signage/screens/04-digital-poster.png",
    sizes: '32" – 65"',
    useCase: "קל להצבה ולנשיאה — מתאים לכל עסק, בדרך כלל להרצת פרסומות ותכני אתרים.",
    specs: [
      'גדלים: 32" עד 65"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע, גימור שטוח ללא מסגרת בולטת, זכוכית גרילה",
      "בנוי לעבודה אינטנסיבית 24/7, כ-50,000 שעות חיים",
    ],
  },
  {
    slug: "outdoor",
    name: "קיוסק חיצוני",
    tagline: "עמיד בתנאי חוץ",
    image: "/images/signage/screens/05-outdoor-kiosk.png",
    sizes: '43" – 98"',
    useCase: "בנוי לעמידה בתנאי מזג אוויר קשים: גשם, שלג, שמש ישירה ולחות.",
    specs: [
      'גדלים: 43" עד 98"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע, גימור שטוח ללא מסגרת בולטת, זכוכית גרילה",
      "בנוי לעבודה אינטנסיבית 24/7, כ-50,000 שעות חיים",
    ],
  },
  {
    slug: "floor",
    name: "שלט רצפה יוקרתי",
    tagline: "נוכחות מרשימה בכניסה",
    image: "/images/signage/screens/06-luxury-floor.png",
    sizes: '32" – 98"',
    useCase: "מתאים לכל עסק, בדרך כלל להרצת פרסומות ותכני אתרים.",
    specs: [
      'גדלים: 32" עד מסכי ענק של 98"',
      "מערכת הפעלה: Android או Windows",
      "חיבורים: USB, HDMI",
      "מערכת מגע, גימור שטוח ללא מסגרת בולטת, זכוכית גרילה",
      "בנוי לעבודה אינטנסיבית 24/7, כ-50,000 שעות חיים",
    ],
  },
];

export const SOFTWARE = {
  name: "DMM — Digital Media Management",
  image: "/images/signage/software/dmm-dashboard.png",
  description:
    "תוכנה לניהול והעלאת תוכן על כל מסכי הפרסום בעסק, עם שליטה מלאה מכל מקום בעולם.",
  features: [
    "שליטה על מספר מסכים במקביל, ללא הגבלת כמות",
    "קביעת זמן תצוגה מותאם לכל תמונה או סרטון",
    "העלאת קבצי וידאו ותמונה בלחיצה אחת",
    "באנר טקסט דינמי שרץ בתחתית המסך",
    "ניווט מסך-מגע לדפי נחיתה ולמועדוני לקוחות",
    "ניהול מרחוק מכל מקום בעולם",
    "ממשק ידידותי וקל לשימוש, כמעט בלי צורך בהדרכה",
    "הגנה מפני חדירת האקרים",
  ],
  compatibility:
    "עובד עם כל טלוויזיה עם חיבור HDMI, וכן עם מסכי China Israel Group הקנייניים עם Android או Windows.",
};
