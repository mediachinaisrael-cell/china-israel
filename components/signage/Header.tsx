"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import BrandImage from "@/components/coc/BrandImage";
import TrackedCtaLink from "@/components/coc/TrackedCtaLink";
import { SIGNAGE_WHATSAPP_MESSAGE } from "@/lib/content/digital-signage-site";

const NAV = [
  { href: "#screens", label: "סוגי מסכים" },
  { href: "#software", label: "תוכנת ניהול" },
  { href: "#how", label: "איך זה עובד" },
  { href: "#contact", label: "צור קשר" },
];

function Logo({ light }: { light: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <BrandImage
        src="/images/logos/d-media-management.png"
        alt="D Media Management"
        className="h-9 w-9 rounded-lg bg-white p-1 object-contain"
        fallback={
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-signage-gradient">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
              <rect x="4" y="5" width="16" height="11" rx="1.5" stroke="white" strokeWidth="2" />
              <path d="M9 20h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
        }
      />
      <span className="leading-none">
        <span
          className={`block font-display text-base font-extrabold transition-colors ${
            light ? "text-white" : "text-slate-900"
          }`}
        >
          מסכי פרסום חכמים
        </span>
        <span
          className={`block text-[11px] transition-colors ${
            light ? "text-white/50" : "text-slate-500"
          }`}
        >
          by D Media Management
        </span>
      </span>
    </a>
  );
}

export default function Header({ sourceSlug }: { sourceSlug: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const light = !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/90 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo light={light} />

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                light
                  ? "text-white/75 hover:bg-white/10 hover:text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <TrackedCtaLink
            ctaType="whatsapp"
            location="header"
            sourceSlug={sourceSlug}
            href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-signage-violet px-4 py-2.5 text-sm font-bold text-white transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            קבלת ייעוץ והצעת מחיר
          </TrackedCtaLink>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={open}
            className={`grid h-11 w-11 cursor-pointer place-items-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet md:hidden ${
              light
                ? "border-white/25 text-white hover:bg-white/10"
                : "border-slate-200 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden">
          <div className="container-page flex flex-col py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-slate-700 transition-colors hover:bg-slate-100"
              >
                {item.label}
              </a>
            ))}
            <TrackedCtaLink
              ctaType="whatsapp"
              location="header_mobile"
              sourceSlug={sourceSlug}
              href={whatsappLink(SIGNAGE_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-signage-violet px-4 py-3 text-base font-bold text-white"
            >
              <MessageCircle className="h-5 w-5" />
              קבלת ייעוץ בוואטסאפ
            </TrackedCtaLink>
          </div>
        </nav>
      )}
    </header>
  );
}
