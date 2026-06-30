import type { Metadata } from "next";
import {
  Calculator,
  Scale,
  Clock,
  ShieldAlert,
  FileClock,
  EyeOff,
  Coins,
  Banknote,
  Lock,
  Activity,
  Timer,
  TrendingDown,
  Network,
  BarChart3,
  Store,
  Fuel,
  Pill,
  Shirt,
  UtensilsCrossed,
  Hotel,
  Stethoscope,
  ShoppingBag,
  Dice5,
  Building2,
  Wallet,
  ScanLine,
  ClipboardList,
  ShieldCheck,
  Check,
  Phone,
  MessageCircle,
  Mail,
  ArrowLeft,
} from "lucide-react";

import Header from "@/components/coc/Header";
import Reveal from "@/components/coc/Reveal";
import Counter from "@/components/coc/Counter";
import LiveDashboard from "@/components/coc/LiveDashboard";
import LeadForm from "@/components/coc/LeadForm";
import FloatingWhatsApp from "@/components/coc/FloatingWhatsApp";
import ProductShot from "@/components/coc/ProductShot";
import Gallery from "@/components/coc/Gallery";
import BrandImage from "@/components/coc/BrandImage";
import { listImages } from "@/lib/gallery";
import {
  contact,
  whatsappLink,
  defaultWhatsappMessage,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Cash On Cloud · ניהול מזומן חכם לעסקים ורשתות | China Israel Group",
  description:
    "מערכת אוטומטית לניהול מזומן: אימות שטרות, תיעוד בזמן אמת וכספת מאובטחת. פחות טעויות, פחות סיכונים, שליטה מלאה בכל סניף.",
};

const problems = [
  { icon: Calculator, text: "טעויות בספירת מזומן ידנית" },
  { icon: Scale, text: "פערים בין הקופה לסכום בפועל" },
  { icon: Clock, text: "בזבוז זמן יקר של עובדים ומנהלים" },
  { icon: ShieldAlert, text: "חשיפה לגניבות פנים וחוץ" },
  { icon: FileClock, text: "סגירת קופה ארוכה ומסורבלת" },
  { icon: EyeOff, text: "חוסר שליטה על תנועת המזומן" },
  { icon: Coins, text: "עלויות תפעול גבוהות בטיפול במזומן" },
];

const steps = [
  {
    icon: Wallet,
    title: "הפקדה",
    text: "העובד מכניס את המזומן לעמדה בלחיצת כפתור — פשוט ומהיר.",
  },
  {
    icon: ScanLine,
    title: "אימות",
    text: "המערכת סופרת ומאמתת כל שטר באופן אוטומטי, ללא טעויות.",
  },
  {
    icon: ClipboardList,
    title: "תיעוד",
    text: "כל פעולה נרשמת בזמן אמת: סכום, עובד, שעה וסניף.",
  },
  {
    icon: ShieldCheck,
    title: "אבטחה",
    text: "הכסף נשמר בכספת נעולה עד לפינוי, בגישה למורשים בלבד.",
  },
];

const realtimeKnows = [
  "כמה כסף הופקד",
  "מי ביצע את ההפקדה",
  "באיזו שעה",
  "באיזה סניף",
  "האם קיימים פערים",
];

const benefits = [
  {
    icon: Calculator,
    title: "צמצום טעויות אנוש",
    text: "ספירה ואימות אוטומטיים מפחיתים משמעותית טעויות ידניות.",
  },
  {
    icon: Lock,
    title: "אבטחת מזומן גבוהה",
    text: "המזומן נשמר בכספת מאובטחת, עם גישה למורשים בלבד.",
  },
  {
    icon: Activity,
    title: "שליטה מלאה בזמן אמת",
    text: "כל ההפקדות מתועדות — ומנהלים עוקבים אחר הנתונים מכל מקום.",
  },
  {
    icon: Timer,
    title: "חיסכון משמעותי בזמן",
    text: "בלי ספירת מזומן ידנית בסוף משמרת — העובדים חוזרים מהר לעבודה.",
  },
  {
    icon: TrendingDown,
    title: "הפחתת פערי קופה",
    text: "כל הפקדה מתועדת ומאומתת, וקל הרבה יותר לאתר חריגות.",
  },
  {
    icon: Banknote,
    title: "יעילות תפעולית",
    text: "פחות זמן על טיפול במזומן, יותר זמן למכירות ולשירות לקוחות.",
  },
  {
    icon: Network,
    title: "חיבור למספר קופות",
    text: "המערכת משרתת כמה עמדות קופה במקביל, בכל הסניפים.",
  },
  {
    icon: BarChart3,
    title: "שקיפות מלאה ודוחות",
    text: "כל פעולה נשמרת ומתועדת — הפקת דוחות ובקרה בקלות.",
  },
];

const audience = [
  { icon: Store, label: "רשתות סופרמרקטים" },
  { icon: ShoppingBag, label: "חנויות נוחות" },
  { icon: Fuel, label: "תחנות דלק" },
  { icon: Pill, label: "רשתות פארם" },
  { icon: Shirt, label: "חנויות אופנה" },
  { icon: UtensilsCrossed, label: "מסעדות ורשתות מזון" },
  { icon: Hotel, label: "בתי מלון" },
  { icon: Stethoscope, label: "בתי חולים" },
  { icon: Building2, label: "קניונים" },
  { icon: Dice5, label: "בתי קזינו" },
];

const whyUs = [
  "ייעוץ מקצועי והתאמת הפתרון לעסק",
  "התקנה והטמעה באתר הלקוח",
  "אינטגרציה עם המערכות הקיימות",
  "הדרכת עובדים מלאה",
  "שירות ותמיכה בישראל",
  "ליווי צמוד גם לאחר ההתקנה",
];

const results = [
  "פחות טעויות",
  "פחות סיכוני גניבה",
  "פחות זמן על טיפול במזומן",
  "יותר שליטה ובקרה",
  "תהליך עבודה יעיל יותר",
  "חיסכון בעלויות תפעול",
];

export default function CashOnCloudPage() {
  // תמונות נטענות אוטומטית מהתיקיות public/images/* — פשוט מפילים קבצים והם מופיעים.
  const productImages = listImages("product");
  const fieldImages = listImages("installations");
  // התמונה הראשונה (לפי א-ב) משמשת כ-Hero; אם אין — נופלים חזרה לקובץ הישן.
  const heroImage = productImages[0] ?? "/images/cash-hero.jpg";
  const whiteImage = productImages[1] ?? productImages[0] ?? "/images/cash-white.jpg";

  return (
    <div id="top" className="relative min-h-screen bg-ink-900 text-white">
      <Header />
      <FloatingWhatsApp />

      <main>
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
          {/* רקע זוהר */}
          <div className="pointer-events-none absolute inset-0 bg-cyan-glow" />
          <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-brand-indigo/30 blur-[120px]" />
          <div className="pointer-events-none absolute top-40 left-1/4 h-72 w-72 rounded-full bg-brand-cyan/20 blur-[120px]" />

          <div className="container-page relative grid items-center gap-12 lg:grid-cols-2">
            {/* טקסט */}
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan-bright" />
                  WINTEC · ניהול מזומן חכם
                </span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                  צמצמו טעויות, חסכו זמן,
                  <br />
                  <span className="text-gradient">ושלטו במזומן בכל סניף.</span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
                  <span className="font-semibold text-white">Cash On Cloud</span>{" "}
                  היא מערכת אוטומטית לניהול מזומן לרשתות ולעסקים — קולטת ומאמתת כל
                  שטר, מתעדת כל פעולה בזמן אמת, ושומרת את הכסף בכספת מאובטחת עד
                  לפינוי.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink(defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-money px-7 py-4 text-base font-bold text-ink-950 shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-money focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                  >
                    <MessageCircle className="h-5 w-5" />
                    לקבלת הדגמה אישית
                  </a>
                  <a
                    href={`tel:${contact.phoneDial}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                  >
                    <Phone className="h-5 w-5" />
                    {contact.phoneDisplay}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
                  {[
                    "אימות שטרות אוטומטי",
                    "כספת מאובטחת",
                    "שירות ותמיכה בישראל",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-money" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* ויזואל: מכונה + לוח בקרה חי */}
            <Reveal delay={200} className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative">
                <ProductShot
                  src={heroImage}
                  alt="מכונת Cash On Cloud לניהול מזומן אוטומטי"
                  className="mx-auto max-w-[18rem] animate-float sm:max-w-xs"
                />
                <div className="mt-6 lg:absolute lg:-bottom-8 lg:-left-6 lg:mt-0 lg:w-[22rem] xl:w-[24rem]">
                  <LiveDashboard />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== PROBLEM ===================== */}
        <section id="problem" className="border-t border-white/6 bg-ink-950 py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow border-warn/30 bg-warn/10 text-warn">
                האתגר היומיומי
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                הבעיה שכל עסק עם מזומן מכיר
              </h2>
              <p className="mt-3 text-white/55">
                עסקים שעובדים עם מזומן מתמודדים מדי יום עם אתגרים שעולים זמן — וכסף.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {problems.map((p, i) => (
                <Reveal key={p.text} delay={i * 60}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5 transition-colors hover:border-warn/30">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-warn/12 text-warn">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <p className="pt-1.5 font-medium text-white/85">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== HOW IT WORKS ===================== */}
        <section id="how" className="py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">הפתרון</span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                איך Cash On Cloud עובדת
              </h2>
              <p className="mt-3 text-white/55">
                המערכת הופכת את כל תהליך ניהול המזומן לאוטומטי, מאובטח ושקוף —
                בארבעה שלבים.
              </p>
            </Reveal>

            <div className="relative mt-14">
              {/* קו מחבר (דסקטופ) */}
              <div
                className="absolute right-0 left-0 top-7 hidden h-px bg-gradient-to-l from-transparent via-brand-cyan/40 to-transparent lg:block"
                aria-hidden
              />
              <ol className="grid gap-8 lg:grid-cols-4">
                {steps.map((s, i) => (
                  <Reveal key={s.title} delay={i * 100} as="li">
                    <div className="relative">
                      <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-glow">
                        <s.icon className="h-6 w-6 text-white" />
                        <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink-950 font-mono text-xs font-bold text-brand-cyan-bright ring-1 ring-white/15">
                          {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 text-center font-display text-xl font-bold">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-center text-sm leading-relaxed text-white/55">
                        {s.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* מה המנהל יודע בזמן אמת */}
            <Reveal className="mt-16">
              <div className="glass p-6 sm:p-8">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="lg:max-w-xs">
                    <h3 className="font-display text-xl font-bold">
                      מה המנהל יודע <span className="text-brand-cyan-bright">בכל רגע</span>
                    </h3>
                    <p className="mt-2 text-sm text-white/55">
                      כל הפקדה הופכת מיד למידע זמין — מכל מקום, בכל זמן.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {realtimeKnows.map((k) => (
                      <span
                        key={k}
                        className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white/85"
                      >
                        <Check className="h-4 w-4 text-money" />
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== PRODUCT GALLERY ===================== */}
        {productImages.length > 1 && (
          <section id="gallery" className="border-t border-white/6 py-20 sm:py-24">
            <div className="container-page">
              <Reveal className="mx-auto max-w-2xl text-center">
                <span className="eyebrow">המוצר מקרוב</span>
                <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  הצצה אל המערכת
                </h2>
                <p className="mt-3 text-white/55">
                  עיצוב קומפקטי ועמיד שמשתלב בכל סביבת עבודה. לחצו על תמונה להגדלה.
                </p>
              </Reveal>
              <Reveal className="mt-12">
                <Gallery images={productImages} variant="product" />
              </Reveal>
            </div>
          </section>
        )}

        {/* ===================== BENEFITS ===================== */}
        <section id="benefits" className="border-t border-white/6 bg-ink-950 py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">היתרונות בשטח</span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                כל מה שהעסק מרוויח
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i % 4) * 80}>
                  <div className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-brand-cyan/40 hover:bg-white/[0.05]">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-cyan/12 text-brand-cyan-bright transition-colors group-hover:bg-brand-cyan/20">
                      <b.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">
                      {b.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* רצועת מדדים */}
            <Reveal className="mt-12">
              <div className="grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-3">
                <div className="bg-ink-950 p-8 text-center">
                  <p className="font-display text-4xl font-extrabold text-brand-cyan-bright">
                    <Counter to={100} suffix="%" />
                  </p>
                  <p className="mt-2 text-sm text-white/55">מהפעולות מתועדות אוטומטית</p>
                </div>
                <div className="bg-ink-950 p-8 text-center">
                  <p className="font-display text-4xl font-extrabold text-brand-cyan-bright">
                    24/7
                  </p>
                  <p className="mt-2 text-sm text-white/55">בקרה בזמן אמת מכל מקום</p>
                </div>
                <div className="bg-ink-950 p-8 text-center">
                  <p className="font-display text-4xl font-extrabold text-brand-cyan-bright">
                    ללא הגבלה
                  </p>
                  <p className="mt-2 text-sm text-white/55">מספר קופות שניתן לחבר</p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== AUDIENCE ===================== */}
        <section id="audience" className="py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">למי זה מתאים</span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                מתאים במיוחד לעסקים עם מחזור מזומן גבוה
              </h2>
            </Reveal>
          </div>

          {/* רצועה נעה דקורטיבית */}
          <div className="relative mt-12 overflow-hidden" aria-hidden>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
            <div className="flex w-max animate-marquee gap-3">
              {[...audience, ...audience].map((a, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/8 bg-white/[0.03] px-4 py-2.5 text-sm text-white/70"
                >
                  <a.icon className="h-4 w-4 text-brand-cyan-bright" />
                  {a.label}
                </span>
              ))}
            </div>
          </div>

          {/* רשת מלאה (נגישה) */}
          <div className="container-page mt-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {audience.map((a, i) => (
                <Reveal key={a.label} delay={(i % 5) * 60}>
                  <div className="flex h-full flex-col items-center gap-2 rounded-2xl border border-white/8 bg-white/[0.03] p-5 text-center transition-colors hover:border-brand-cyan/30">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-cyan/12 text-brand-cyan-bright">
                      <a.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-white/80">{a.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== WHY US ===================== */}
        <section id="why" className="border-t border-white/6 bg-ink-950 py-20 sm:py-24">
          <div className="container-page grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <ProductShot
                src={whiteImage}
                alt="מכונת Cash On Cloud — דגם בגוון לבן"
                ratio="aspect-[4/3]"
                className="mx-auto max-w-md"
              />
            </Reveal>

            <div>
              <Reveal>
                <span className="eyebrow">הליווי שלנו</span>
                <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  למה לבחור ב-China Israel Group?
                </h2>
                <p className="mt-3 text-white/60">
                  אנחנו מספקים פתרונות קמעונאות חכמה מקצה לקצה — ומלווים אתכם לכל
                  אורך הדרך, הרבה מעבר לאספקת המערכת.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {whyUs.map((w, i) => (
                  <Reveal key={w} delay={i * 70}>
                    <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-4">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-money/15 text-money">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-white/85">{w}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== RESULTS ===================== */}
        <section className="py-20 sm:py-24">
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">השורה התחתונה</span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                התוצאה עם Cash On Cloud
              </h2>
            </Reveal>
            <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-2">
              {results.map((r, i) => (
                <Reveal key={r} delay={(i % 2) * 80}>
                  <div className="flex items-center gap-3 rounded-xl bg-gradient-to-l from-brand-cyan/10 to-transparent p-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-cyan/20 text-brand-cyan-bright">
                      <Check className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-white/90">{r}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== IN THE FIELD / INSTALLATIONS ===================== */}
        {fieldImages.length > 0 && (
          <section id="field" className="border-t border-white/6 bg-ink-950 py-20 sm:py-24">
            <div className="container-page">
              <Reveal className="mx-auto max-w-2xl text-center">
                <span className="eyebrow">אצל הלקוחות</span>
                <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  המוצר בשטח, אצל לקוחות
                </h2>
                <p className="mt-3 text-white/55">
                  כך זה נראה בסניפים אמיתיים — מותקן, מחובר ועובד מהיום הראשון.
                </p>
              </Reveal>
              <Reveal className="mt-12">
                <Gallery images={fieldImages} variant="field" />
              </Reveal>
            </div>
          </section>
        )}

        {/* ===================== CONTACT / CTA ===================== */}
        <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-cyan-glow" />
          <div className="container-page relative grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">בואו נדבר</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                רוצים לראות איך Cash On Cloud
                <br />
                <span className="text-gradient">משפרת את ניהול המזומן אצלכם?</span>
              </h2>
              <p className="mt-4 max-w-md text-white/60">
                השאירו פרטים וקבלו הדגמה אישית עם מומחי China Israel Group —
                נראה לכם בדיוק איך זה עובד בעסק שלכם.
              </p>

              <div className="mt-8 space-y-3">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.07]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-money/15 text-money">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/50">וואטסאפ</span>
                    <span className="font-semibold text-white">שליחת הודעה מהירה</span>
                  </span>
                </a>
                <a
                  href={`tel:${contact.phoneDial}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.07]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-cyan/15 text-brand-cyan-bright">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/50">טלפון</span>
                    <span className="font-semibold text-white">{contact.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.07]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-indigo-light/20 text-brand-cyan-bright">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/50">אימייל</span>
                    <span className="font-semibold text-white">{contact.email}</span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="glass p-6 shadow-card sm:p-8">
                <h3 className="font-display text-xl font-bold">קבלו הדגמה אישית</h3>
                <p className="mb-6 mt-1 text-sm text-white/55">
                  מלאו פרטים ונחזור אליכם בהקדם.
                </p>
                <LeadForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-white/8 bg-ink-950 py-10">
        <div className="container-page flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-right">
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <div>
              <p className="font-display text-lg font-extrabold">Cash On Cloud</p>
              <p className="text-sm text-white/45">מערכת חכמה לניהול מזומן</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-white/40">מבית</span>
              <BrandImage
                src="/images/logos/china-israel-group.png"
                alt={contact.companyName}
                className="h-9 w-auto rounded-lg bg-white p-1.5"
                fallback={
                  <span className="text-sm font-semibold text-white/70">
                    {contact.companyName}
                  </span>
                }
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-money px-5 py-2.5 text-sm font-bold text-ink-950 transition-all hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              דברו איתנו
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 px-4 py-2.5 text-sm text-white/70 transition-colors hover:text-white"
            >
              כל הדפים
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="container-page mt-8 text-center text-xs text-white/30 sm:text-right">
          © {new Date().getFullYear()} {contact.companyName}. כל הזכויות שמורות.
        </p>
      </footer>
    </div>
  );
}
