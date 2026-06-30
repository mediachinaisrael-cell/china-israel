"use client";

import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { whatsappLink, defaultWhatsappMessage } from "@/lib/site";
import BrandImage from "@/components/coc/BrandImage";

const NAV = [
  { href: "#problem", label: "הבעיה" },
  { href: "#how", label: "איך זה עובד" },
  { href: "#gallery", label: "גלריה" },
  { href: "#benefits", label: "יתרונות" },
  { href: "#audience", label: "למי מתאים" },
  { href: "#contact", label: "צור קשר" },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5">
      <BrandImage
        src="/images/logos/cash-on-cloud-icon.png"
        alt="Cash On Cloud"
        className="h-9 w-9 object-contain"
        fallback={
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-gradient">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
              <circle cx="12" cy="12" r="7" stroke="white" strokeWidth="2" opacity="0.5" />
              <circle cx="12" cy="12" r="3" fill="white" />
            </svg>
          </span>
        }
      />
      <span className="leading-none">
        <span className="block font-display text-base font-extrabold text-white">
          Cash On Cloud
        </span>
        <span className="block text-[11px] text-white/45">by China Israel Group</span>
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
          ? "border-b border-white/8 bg-ink-950/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />

        {/* ניווט דסקטופ */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-money px-4 py-2.5 text-sm font-bold text-ink-950 transition-all hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-money focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            דברו איתנו
          </a>

          {/* כפתור תפריט מובייל */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* תפריט מובייל */}
      {open && (
        <nav className="border-t border-white/8 bg-ink-950/95 backdrop-blur-md md:hidden">
          <div className="container-page flex flex-col py-3">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-white/80 transition-colors hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-money px-4 py-3 text-base font-bold text-ink-950"
            >
              <MessageCircle className="h-5 w-5" />
              דברו איתנו בוואטסאפ
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
