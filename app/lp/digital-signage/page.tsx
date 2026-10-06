import type { Metadata } from "next";
import {
  Zap,
  Wifi,
  Hand,
  Radar,
  Palette,
  ShieldCheck,
  Maximize,
  Check,
  Phone,
  MessageCircle,
  Mail,
  ArrowLeft,
  MapPin,
  MonitorPlay,
} from "lucide-react";

import Reveal from "@/components/coc/Reveal";
import TrackedCtaLink from "@/components/coc/TrackedCtaLink";
import ProductShot from "@/components/coc/ProductShot";
import BrandImage from "@/components/coc/BrandImage";
import InstallationsPuzzle from "@/components/coc/InstallationsPuzzle";
import HeroScreenShot from "@/components/signage/HeroScreenShot";
import Header from "@/components/signage/Header";
import FloatingWhatsApp from "@/components/signage/FloatingWhatsApp";
import Faq from "@/components/signage/Faq";
import LeadForm from "@/components/signage/LeadForm";
import ScreenTypesGrid from "@/components/signage/ScreenTypesGrid";
import { SCREEN_TYPES, SOFTWARE } from "@/lib/content/digital-signage";
import { SIGNAGE_SOURCE_SLUG, SIGNAGE_WHATSAPP_MESSAGE } from "@/lib/content/digital-signage-site";
import { contact, whatsappLink } from "@/lib/site";
import { listImages } from "@/lib/gallery";

const SOURCE_SLUG = SIGNAGE_SOURCE_SLUG;

export const metadata: Metadata = {
  title: "מסכי פרסום חכמים לעסקים | China Israel Group",
  description:
    "מסכי פרסום דיגיטליים לכל עסק — מעמדות דלפק ועד שלטי רצפה יוקרתיים, עם תוכנת ניהול תוכן מרחוק לכל המסכים במקביל.",
};

const BENEFITS = [
  { icon: Zap, text: "עדכון תוכן דינמי בזמן אמת, בלי להחליף פוסטרים" },
  { icon: Wifi, text: "תקשורת אלחוטית — עדכון מרחוק דרך Wi-Fi או Bluetooth" },
  { icon: Hand, text: "מסכי מגע לניווט ולתקשורת עם הלקוח" },
  { icon: Radar, text: "חיישנים מובנים לתגובה חכמה לסביבה" },
  { icon: Palette, text: "התאמת תוכן לקהל היעד הספציפי שלכם" },
  { icon: ShieldCheck, text: "בנייה עמידה, גם לתנאי חוץ קשים" },
  { icon: Maximize, text: "מגוון רחב של גדלים וצורות, לכל חלל" },
];

const WHY_US = [
  "ייעוץ מקצועי והתאמת המסך הנכון לחלל שלכם",
  "התקנה והטמעה באתר הלקוח",
  "אינטגרציה עם תוכנת ניהול התוכן",
  "הדרכת צוות מלאה",
  "שירות ותמיכה בישראל",
  "ליווי צמוד גם לאחר ההתקנה",
];

export default function DigitalSignagePage() {
  const heroImage = "/images/signage/screens/hero-floor-stand.png"; // מסך עומד (floor stand)
  const fieldImages = listImages("signage/installations");

  return (
    <div id="top" className="relative min-h-screen bg-slate-50 text-slate-900">
      <Header sourceSlug={SOURCE_SLUG} />
      <FloatingWhatsApp sourceSlug={SOURCE_SLUG} />

      <main>
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden bg-gradient-to-bl from-[#1E0B42] via-signage-deep to-signage-violet pt-28 pb-16 text-white sm:pt-32 sm:pb-24">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-violet-glow" />
          <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#1E0B42]/40 blur-[120px]" />
          <div className="pointer-events-none absolute top-40 left-1/4 h-72 w-72 rounded-full bg-signage-violet-bright/25 blur-[120px]" />

          <div className="container-page relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <Reveal>
                <span className="eyebrow">מסכי פרסום · China Israel Group</span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                  עדכנו את הפרסום בעסק שלכם
                  <br />
                  <span className="bg-gradient-to-l from-signage-violet-bright to-signage-pink bg-clip-text text-transparent">
                    מרחוק, בלחיצת כפתור.
                  </span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">
                  מסכי פרסום דיגיטליים חכמים בכל גודל וצורה — מעמדת דלפק ועד שלט
                  רצפה יוקרתי — עם תוכנת ניהול תוכן שמעדכנת את כל המסכים בעסק
                  במקביל, מכל מקום בעולם.
                </p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <TrackedCtaLink
                    ctaType="whatsapp"
                    location="hero"
                    sourceSlug={SOURCE_SLUG}
                    href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-signage-violet px-7 py-4 text-base font-bold text-white shadow-glow-violet transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E0B42] sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5" />
                    קבלת ייעוץ והצעת מחיר
                  </TrackedCtaLink>
                  <TrackedCtaLink
                    ctaType="phone"
                    location="hero"
                    sourceSlug={SOURCE_SLUG}
                    href={`tel:${contact.phoneDial}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E0B42] sm:w-auto"
                  >
                    <Phone className="h-5 w-5" />
                    {contact.phoneDisplay}
                  </TrackedCtaLink>
                </div>
              </Reveal>

            </div>

            <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-xs lg:max-w-sm">
              <div className="relative">
                <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center">
                  <div className="h-64 w-64 rounded-full bg-signage-violet-bright/25 blur-[70px] sm:h-80 sm:w-80" />
                </div>
                <Reveal delay={200}>
                  <HeroScreenShot
                    src={heroImage}
                    alt="מסך פרסום דיגיטלי עומד"
                    ratio="aspect-[8/16]"
                    className="mx-auto"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== BENEFITS ===================== */}
        <section id="benefits" className="relative bg-[#F1E9FB] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                למה עסקים עוברים למסכים דיגיטליים
              </h2>
              <p className="mt-3 text-slate-500">
                מסכים או תצוגות אלקטרוניות שמציגים מידע פרסומי בצורה דיגיטלית
                ודינמית — במקום פוסטר שצריך להחליף ידנית.
              </p>
            </Reveal>

            <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((b, i) => (
                <Reveal key={b.text} delay={i * 60}>
                  <div className="card-light flex h-full items-start gap-4 p-6 transition-all hover:-translate-y-1 hover:shadow-premium">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-signage-violet/10 text-signage-violet">
                      <b.icon className="h-5 w-5" />
                    </span>
                    <p className="pt-1.5 font-medium text-slate-800">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== SCREEN TYPES ===================== */}
        <section id="screens" className="relative bg-[#EDE4FA] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-light">סוגי מסכים</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                פתרון מסך לכל מקום בעסק
              </h2>
              <p className="mt-3 text-slate-500">
                לחצו על כל סוג מסך כדי לראות גדלים, מפרט טכני והתאמה לשימוש.
              </p>
            </Reveal>
            <Reveal className="mt-12">
              <ScreenTypesGrid items={SCREEN_TYPES} />
            </Reveal>
          </div>
        </section>

        {/* ===================== PROOF: אצל הלקוחות בשטח ===================== */}
        {fieldImages.length > 0 && (
          <section id="field" className="relative bg-[#F1E9FB] py-20 sm:py-24">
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
                <InstallationsPuzzle
                  images={fieldImages}
                  accentClassName="hover:shadow-glow-violet focus-visible:ring-signage-violet"
                  lightboxFocusRingClassName="focus-visible:ring-signage-violet"
                />
              </Reveal>
            </div>

            <div className="container-page mt-14 flex justify-center">
              <TrackedCtaLink
                ctaType="whatsapp"
                location="proof_cta"
                sourceSlug={SOURCE_SLUG}
                href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-signage-violet px-7 py-4 text-base font-bold text-white shadow-glow-violet transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                גם אני רוצה מסך כזה בעסק שלי
              </TrackedCtaLink>
            </div>
          </section>
        )}

        {/* ===================== SOFTWARE ===================== */}
        <section id="software" className="relative bg-[#F1E9FB] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="order-2 lg:order-1">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                {SOFTWARE.name}
              </h2>
              <p className="mt-3 text-slate-600">{SOFTWARE.description}</p>

              <ul className="mt-6 space-y-2.5">
                {SOFTWARE.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-signage-violet" />
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-xl border border-signage-violet/15 bg-white p-4 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">תאימות: </span>
                {SOFTWARE.compatibility}
              </p>
            </Reveal>

            <Reveal delay={100} className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-card-light">
                <div className="flex items-center gap-1.5 border-b border-black/5 bg-slate-50 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="mr-2 flex items-center gap-1.5 text-xs text-slate-400">
                    <MonitorPlay className="h-3.5 w-3.5" />
                    {SOFTWARE.name}
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SOFTWARE.image}
                  alt={`ממשק ${SOFTWARE.name}`}
                  loading="lazy"
                  className="w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== HOW / WHY US ===================== */}
        <section id="how" className="relative bg-[#EDE4FA] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="container-page">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                למה לבחור ב-China Israel?
              </h2>
              <p className="mt-3 text-slate-600">
                אנחנו מספקים פתרונות מסכי פרסום מקצה לקצה — ומלווים אתכם לכל
                אורך הדרך, מהבחירה ועד ההתקנה.
              </p>
            </Reveal>

            <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
              {WHY_US.map((w, i) => (
                <Reveal key={w} delay={(i % 3) * 80}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-premium ring-1 ring-black/5 transition-all hover:-translate-y-0.5">
                    <Check className="h-4 w-4 text-signage-violet" />
                    {w}
                  </span>
                </Reveal>
              ))}
            </div>

            <div className="mt-14 flex justify-center">
              <TrackedCtaLink
                ctaType="whatsapp"
                location="mid_cta"
                sourceSlug={SOURCE_SLUG}
                href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-signage-violet px-7 py-4 text-base font-bold text-white shadow-glow-violet transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                גם אני רוצה מסך פרסום בעסק שלי
              </TrackedCtaLink>
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section id="faq" className="relative bg-[#F1E9FB] py-20 sm:py-24">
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
                href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                יש לי שאלה אחרת
              </TrackedCtaLink>
            </Reveal>
          </div>
        </section>

        {/* ===================== CONTACT / CTA ===================== */}
        <section id="contact" className="relative overflow-hidden bg-[#EDE4FA] py-20 sm:py-24">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-slate-300/70 to-transparent"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-violet-glow opacity-50" />
          <div className="container-page relative grid items-start gap-10 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow-light">בואו נדבר</span>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                רוצים לראות איך מסך פרסום
                <br />
                <span className="bg-gradient-to-l from-signage-violet to-signage-pink bg-clip-text text-transparent">
                  משדרג את העסק שלכם?
                </span>
              </h2>
              <p className="mt-4 max-w-md text-slate-600">
                השאירו פרטים וקבלו ייעוץ אישי עם מומחי China Israel Group —
                נראה לכם בדיוק איזה מסך מתאים לכם. נחזור אליכם עוד היום.
              </p>

              <p className="mt-8 text-sm font-medium text-slate-500">או צרו קשר ישירות</p>
              <div className="mt-3 space-y-3">
                <TrackedCtaLink
                  ctaType="whatsapp"
                  location="contact"
                  sourceSlug={SOURCE_SLUG}
                  href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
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
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-signage-violet/12 text-signage-violet">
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
              <div className="relative rounded-3xl border border-signage-violet/25 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,.08),0_0_60px_-15px_rgba(124,58,237,0.35)] sm:p-8">
                <h3 className="font-display text-xl font-bold text-slate-900">קבלו ייעוץ והצעת מחיר</h3>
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
      <footer className="border-t border-slate-200 bg-[#F1E9FB] py-10">
        <div className="container-page flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-right">
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <div>
              <p className="font-display text-lg font-extrabold text-slate-900">מסכי פרסום חכמים</p>
              <p className="text-sm text-slate-500">פתרונות תצוגה דיגיטלית לעסקים</p>
              <p className="mt-1 text-sm text-slate-500">{contact.address}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs text-slate-400">מבית</span>
              <BrandImage
                src="/images/logos/d-media-management.png"
                alt="D Media Management"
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
              href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-signage-violet px-5 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110"
            >
              <MessageCircle className="h-4 w-4" />
              קבלת ייעוץ והצעת מחיר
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
