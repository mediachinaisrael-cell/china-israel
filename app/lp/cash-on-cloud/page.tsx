import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  Calculator,
  Clock,
  ShieldAlert,
  EyeOff,
  Coins,
  Wallet,
  ScanLine,
  ClipboardList,
  ShieldCheck,
  Check,
  Phone,
  MessageCircle,
  Mail,
  ArrowLeft,
  MapPin,
} from "lucide-react";

import Header from "@/components/coc/Header";
import Reveal from "@/components/coc/Reveal";
import LeadForm from "@/components/coc/LeadForm";
import FloatingWhatsApp from "@/components/coc/FloatingWhatsApp";
import ProductShot from "@/components/coc/ProductShot";
import InstallationsPuzzle from "@/components/coc/InstallationsPuzzle";
import LogoWall from "@/components/coc/LogoWall";
import Testimonials from "@/components/coc/Testimonials";
import Faq from "@/components/coc/Faq";
import TrackedCtaLink from "@/components/coc/TrackedCtaLink";
import BrandImage from "@/components/coc/BrandImage";
import { listImages } from "@/lib/gallery";
import { testimonials } from "@/lib/testimonials";
import { getPageContent } from "@/lib/crm/content";
import { mergeContent } from "@/lib/content/cash-on-cloud.defaults";
import {
  contact,
  whatsappLink,
  defaultWhatsappMessage,
} from "@/lib/site";

const SOURCE_SLUG = "cash-on-cloud";

// הגלריה מתחת לקיפול — נטענת בבאנדל נפרד כדי לא לנפח את הצ'אנק הראשי של הדף.
const Gallery = dynamic(() => import("@/components/coc/Gallery"));

export const metadata: Metadata = {
  title: "Cash On Cloud · ניהול מזומן חכם לעסקים ורשתות | China Israel Group",
  description:
    "מערכת אוטומטית לניהול מזומן: אימות שטרות, תיעוד בזמן אמת והכסף נשאר במקום בטוח. פחות טעויות, פחות סיכונים, שליטה מלאה בכל סניף.",
};

// בלי זה הדף מתועד סטטית בזמן ה-build (Next לא מזהה אוטומטית ש-getPageContent
// תלוי ב-DB) — עדכון תוכן מה-CRM לא היה מופיע בלי deploy נוסף. 30 שניות נותן
// עדכון כמעט-מיידי בלי לגרום לכל טעינת דף לחכות לשאילתת DB בפועל.
export const revalidate = 30;

// האייקונים קבועים בקוד לפי מיקום — רק הטקסט ניתן לעריכה ב-/crm/content.
const PROBLEM_ICONS = [Calculator, ShieldAlert, Clock, EyeOff, Coins];
const STEP_ICONS = [Wallet, ScanLine, ClipboardList, ShieldCheck];

const realtimeKnows = [
  "כמה כסף הופקד",
  "מי ביצע את ההפקדה",
  "באיזו שעה",
  "באיזה סניף",
  "האם קיימים פערים",
];

export default async function CashOnCloudPage() {
  const dbContent = await getPageContent("cash-on-cloud");
  const content = mergeContent(dbContent);

  const problems = PROBLEM_ICONS.map((icon, i) => ({ icon, text: content.problems[i] }));
  const steps = STEP_ICONS.map((icon, i) => ({ icon, ...content.steps[i] }));
  const whyUs = content.whyUs;
  const results = content.results;

  // תמונות: אם הועלו תמונות ב-CRM (content.images) הן גוברות; אחרת נטענות
  // אוטומטית מהתיקיות public/images/* — פשוט מפילים קבצים והם מופיעים.
  const productImages = content.images.product.length > 0 ? content.images.product : listImages("product");
  const fieldImages = content.images.installations.length > 0 ? content.images.installations : listImages("installations");
  const clientLogos = content.images.clientLogos.length > 0 ? content.images.clientLogos : listImages("client-logos");
  const heroImage = content.images.heroOverride ?? productImages[0] ?? "/images/cash-hero.jpg";
  const whiteImage = productImages[1] ?? productImages[0] ?? "/images/cash-white.jpg";

  return (
    <div id="top" className="relative min-h-screen bg-slate-50 text-slate-900">
      <Header sourceSlug={SOURCE_SLUG} />
      <FloatingWhatsApp sourceSlug={SOURCE_SLUG} />

      <main>
        {/* ===================== HERO (היחיד הכהה בדף) ===================== */}
        <section className="relative overflow-hidden bg-gradient-to-bl from-[#0A1633] via-brand-sky-deep to-brand-cyan pt-28 pb-16 text-white sm:pt-32 sm:pb-24">
          {/* רשת עדינה ברקע, בהשראת חומרי הפרסום של המותג */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden
          />
          {/* רקע זוהר */}
          <div className="pointer-events-none absolute inset-0 bg-cyan-glow" />
          <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#0A1633]/40 blur-[120px]" />
          <div className="pointer-events-none absolute top-40 left-1/4 h-72 w-72 rounded-full bg-brand-cyan-bright/25 blur-[120px]" />

          <div className="container-page relative grid items-center gap-12 lg:grid-cols-2">
            {/* טקסט */}
            <div>
              <Reveal>
                <span className="eyebrow">Cash On Cloud · ניהול מזומן חכם</span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                  {content.heroHeadlineLine1}
                  <br />
                  <span className="bg-gradient-to-l from-brand-cyan to-brand-sky-deep bg-clip-text text-transparent">{content.heroHeadlineLine2}</span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
                  <span className="font-semibold text-white">Cash On Cloud</span>{" "}
                  {content.heroSubheadline}
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <TrackedCtaLink
                    ctaType="whatsapp"
                    location="hero"
                    sourceSlug={SOURCE_SLUG}
                    href={whatsappLink(defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-cyan px-7 py-4 text-base font-bold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111F] sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    לקבלת הדגמה אישית
                  </TrackedCtaLink>
                  <TrackedCtaLink
                    ctaType="phone"
                    location="hero"
                    sourceSlug={SOURCE_SLUG}
                    href={`tel:${contact.phoneDial}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#07111F] sm:w-auto"
                  >
                    <Phone className="h-5 w-5" />
                    {contact.phoneDisplay}
                  </TrackedCtaLink>
                </div>
              </Reveal>

              {fieldImages.length > 0 && (
                <Reveal delay={380}>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex -space-x-3 rtl:space-x-reverse">
                      {fieldImages.slice(0, 3).map((src) => (
                        <div
                          key={src}
                          className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-[#07111F]"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-white/55">
                      כבר מותקן ופעיל בעסקים בישראל
                    </p>
                  </div>
                </Reveal>
              )}
            </div>

            {/* ויזואל: מכונה */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="relative">
                {/* זוהר ממוקד מאחורי המכונה — מוסיף עומק ונותן לצבעי המותג להתבלט */}
                <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
                  <div className="h-64 w-64 rounded-full bg-brand-cyan/25 blur-[70px] sm:h-80 sm:w-80" />
                </div>
                <Reveal delay={200}>
                  <div
                    className="lg:translate-x-[var(--hero-img-x)] lg:translate-y-[var(--hero-img-y)]"
                    style={
                      {
                        "--hero-img-x": `${content.heroImagePosition.x}px`,
                        "--hero-img-y": `${content.heroImagePosition.y}px`,
                      } as React.CSSProperties
                    }
                  >
                    <ProductShot
                      src={heroImage}
                      alt="מכונת Cash On Cloud לניהול מזומן אוטומטי"
                      className="mx-auto max-w-[22rem] animate-float sm:max-w-md"
                      priority
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== PROBLEM ===================== */}
        <section id="problem" className="relative bg-[#E9EEF5] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                הבעיה שכל עסק עם מזומן מכיר
              </h2>
              <p className="mt-3 text-slate-500">
                עסקים שעובדים עם מזומן מתמודדים מדי יום עם אתגרים שעולים זמן — וכסף.
              </p>
            </Reveal>

            <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {problems.map((p, i) => (
                <Reveal key={p.text} delay={i * 60}>
                  <div className="card-light flex h-full items-start gap-4 p-6 transition-all hover:-translate-y-1 hover:shadow-premium">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-600">
                      <p.icon className="h-5 w-5" />
                    </span>
                    <p className="pt-1.5 font-medium text-slate-800">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== HOW IT WORKS ===================== */}
        <section id="how" className="relative bg-[#E1E8F2] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-light">הפתרון</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                איך Cash On Cloud עובדת
              </h2>
              <p className="mt-3 text-slate-500">
                המערכת הופכת את כל תהליך ניהול המזומן לאוטומטי, מאובטח ושקוף —
                בארבעה שלבים.
              </p>
            </Reveal>

            <div className="relative mt-14">
              {/* קו מחבר (דסקטופ) */}
              <div
                className="absolute right-0 left-0 top-7 hidden h-px bg-gradient-to-l from-transparent via-brand-cyan/30 to-transparent lg:block"
                aria-hidden
              />
              <ol className="grid gap-8 lg:grid-cols-4">
                {steps.map((s, i) => (
                  <Reveal key={s.title} delay={i * 100} as="li">
                    <div className="relative">
                      <div className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient shadow-glow">
                        <s.icon className="h-6 w-6 text-white" />
                        <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-slate-900 font-mono text-xs font-bold text-brand-cyan ring-4 ring-white">
                          {i + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 text-center font-display text-xl font-bold text-slate-900">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
                        {s.text}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* מה המנהל יודע בזמן אמת */}
            <Reveal className="mt-16">
              <div className="card-light p-6 sm:p-8">
                <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
                  <div className="lg:max-w-xs">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      מה המנהל יודע <span className="text-brand-cyan">בכל רגע</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      כל הפקדה הופכת מיד למידע זמין — מכל מקום, בכל זמן.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {realtimeKnows.map((k) => (
                      <span
                        key={k}
                        className="inline-flex items-center gap-2 rounded-xl border border-black/5 bg-[#E9EEF5] px-4 py-2.5 text-sm font-medium text-slate-800"
                      >
                        <Check className="h-4 w-4 text-brand-cyan" />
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
          <section id="gallery" className="relative bg-[#D6E2F5] py-20 sm:py-24">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <div className="container-page">
              <Reveal className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  הצצה אל המערכת
                </h2>
                <p className="mt-3 text-slate-500">
                  עיצוב קומפקטי ועמיד שמשתלב בכל סביבת עבודה. לחצו על תמונה להגדלה.
                </p>
              </Reveal>
              <Reveal className="mt-12">
                <Gallery images={productImages} variant="product" />
              </Reveal>
            </div>
          </section>
        )}

        {/* ===================== PROOF: אצל הלקוחות בשטח ===================== */}
        {fieldImages.length > 0 && (
          <section id="field" className="relative bg-[#E9EEF5] py-20 sm:py-24">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <div className="container-page">
              <Reveal className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  המוצר בשטח, אצל לקוחות
                </h2>
                <p className="mt-3 text-slate-500">
                  כך זה נראה בסניפים אמיתיים — מותקן, מחובר ועובד מהיום הראשון.
                </p>
              </Reveal>
              <Reveal className="mt-12">
                <InstallationsPuzzle images={fieldImages} />
              </Reveal>
            </div>

            <div className="container-page mt-14 flex justify-center">
              <TrackedCtaLink
                ctaType="whatsapp"
                location="proof_cta"
                sourceSlug={SOURCE_SLUG}
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-cyan px-7 py-4 text-base font-bold text-white shadow-glow transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                גם אני רוצה את זה בעסק שלי
              </TrackedCtaLink>
            </div>
          </section>
        )}

        {/* ===================== BENEFITS (מיזוג: למה אנחנו + התוצאה) ===================== */}
        <section id="why" className="relative bg-[#E1E8F2] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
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
                <span className="eyebrow-light">הליווי שלנו</span>
                <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  למה לבחור ב-China Israel?
                </h2>
                <p className="mt-3 text-slate-600">
                  אנחנו מספקים פתרונות קמעונאות חכמה מקצה לקצה — ומלווים אתכם לכל
                  אורך הדרך, הרבה מעבר לאספקת המערכת.
                </p>
              </Reveal>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {whyUs.map((w, i) => (
                  <Reveal key={w} delay={i * 70}>
                    <div className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-premium">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-cyan/12 text-brand-cyan">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-sm font-medium text-slate-800">{w}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          <div className="container-page relative mt-16 pt-16">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                התוצאה עם Cash On Cloud
              </h2>
            </Reveal>
            <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
              {results.map((r, i) => (
                <Reveal key={r} delay={(i % 3) * 80}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-premium ring-1 ring-black/5 transition-all hover:-translate-y-0.5">
                    <Check className="h-4 w-4 text-brand-cyan" />
                    {r}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== CUSTOMER LOGOS (מוצג רק כשיש לוגואים אמיתיים) ===================== */}
        {clientLogos.length > 0 && (
          <section className="relative bg-[#D6E2F5] py-16 sm:py-20">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <div className="container-page">
              <p className="mb-8 text-center text-sm font-medium text-slate-500">
                מהעסקים שסומכים עלינו
              </p>
              <LogoWall logos={clientLogos} />
            </div>
          </section>
        )}

        {/* ===================== TESTIMONIALS (מוצג רק כשיש עדויות אמיתיות) ===================== */}
        {testimonials.length > 0 && (
          <section className="relative bg-[#E9EEF5] py-20 sm:py-24">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
              aria-hidden
            />
            <div className="container-page">
              <Reveal className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                  לקוחות מספרים
                </h2>
              </Reveal>
              <div className="mt-12">
                <Testimonials items={testimonials} />
              </div>
            </div>
          </section>
        )}

        {/* ===================== FAQ ===================== */}
        <section id="faq" className="relative bg-[#E1E8F2] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                שאלות שכולם שואלים לפני שמתחילים
              </h2>
              <p className="mt-3 text-slate-500">
                אם יש לכם עוד שאלה — פשוט תכתבו לנו בוואטסאפ, נענה מהר.
              </p>
            </Reveal>

            <div className="mt-12">
              <Faq />
            </div>

            <Reveal className="mt-12 flex justify-center">
              <TrackedCtaLink
                ctaType="whatsapp"
                location="faq_cta"
                sourceSlug={SOURCE_SLUG}
                href={whatsappLink(defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                יש לי שאלה אחרת
              </TrackedCtaLink>
            </Reveal>
          </div>
        </section>

        {/* ===================== CONTACT / CTA ===================== */}
        <section id="contact" className="relative overflow-hidden bg-[#D6E2F5] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-cyan-glow opacity-50" />
          <div className="container-page relative grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow-light">בואו נדבר</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                רוצים לראות איך Cash On Cloud
                <br />
                <span className="bg-gradient-to-l from-brand-cyan to-brand-sky-deep bg-clip-text text-transparent">משפרת את ניהול המזומן אצלכם?</span>
              </h2>
              <p className="mt-4 max-w-md text-slate-600">
                השאירו פרטים וקבלו הדגמה אישית עם מומחי China Israel Group —
                נראה לכם בדיוק איך זה עובד בעסק שלכם. נחזור אליכם עוד היום.
              </p>

              <p className="mt-8 text-sm font-medium text-slate-500">או צרו קשר ישירות</p>
              <div className="mt-3 space-y-3">
                <TrackedCtaLink
                  ctaType="whatsapp"
                  location="contact"
                  sourceSlug={SOURCE_SLUG}
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-premium"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-money/15 text-emerald-600">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-500">וואטסאפ</span>
                    <span className="font-semibold text-slate-900">שליחת הודעה מהירה</span>
                  </span>
                </TrackedCtaLink>
                <TrackedCtaLink
                  ctaType="phone"
                  location="contact"
                  sourceSlug={SOURCE_SLUG}
                  href={`tel:${contact.phoneDial}`}
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-premium"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-cyan/12 text-brand-cyan">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-500">טלפון</span>
                    <span className="font-semibold text-slate-900">{contact.phoneDisplay}</span>
                  </span>
                </TrackedCtaLink>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 hover:text-slate-800">
                  <Mail className="h-4 w-4" />
                  {contact.email}
                </a>
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {contact.address}
                </span>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative rounded-3xl border border-brand-cyan/25 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,.08),0_0_60px_-15px_rgba(14,165,233,0.35)] sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900">קבלו הדגמה אישית</h3>
                <p className="mb-6 mt-1 text-sm text-slate-500">
                  מלאו פרטים ונחזור אליכם עוד היום.
                </p>
                <LeadForm sourceSlug={SOURCE_SLUG} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="border-t border-slate-200 bg-[#E9EEF5] py-10">
        <div className="container-page flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-right">
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <div>
              <p className="font-display text-lg font-extrabold text-slate-900">Cash On Cloud</p>
              <p className="text-sm text-slate-500">מערכת חכמה לניהול מזומן</p>
              <p className="mt-1 text-sm text-slate-500">{contact.address}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-400">מבית</span>
              <BrandImage
                src="/images/logos/china-israel-group.png"
                alt={contact.companyName}
                className="h-9 w-auto rounded-lg bg-white p-1.5 ring-1 ring-slate-200"
                fallback={
                  <span className="text-sm font-semibold text-slate-700">
                    {contact.companyName}
                  </span>
                }
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <TrackedCtaLink
              ctaType="whatsapp"
              location="footer"
              sourceSlug={SOURCE_SLUG}
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-cyan px-5 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              קבלו הדגמה אישית
            </TrackedCtaLink>
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-600 transition-colors hover:text-slate-900"
            >
              כל הדפים
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="container-page mt-8 text-center text-xs text-slate-400 sm:text-right">
          © {new Date().getFullYear()} {contact.companyName}. כל הזכויות שמורות.
        </p>
      </footer>
    </div>
  );
}
