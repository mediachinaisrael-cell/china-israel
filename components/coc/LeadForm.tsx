"use client";

import { useRef, useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { contact, whatsappLink } from "@/lib/site";

type Errors = { name?: string; phone?: string };

const inputBase =
  "h-12 w-full rounded-xl border bg-white/[0.04] px-4 text-base text-white placeholder-white/35 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ink-800";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "נא להזין שם מלא";
    if (phone.replace(/\D/g, "").length < 9) next.phone = "נא להזין מספר טלפון תקין";
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.phone) phoneRef.current?.focus();
      return;
    }

    setSending(true);
    const message =
      `היי, אשמח להדגמה של ${contact.product} 🙂\n` +
      `שם: ${name}\n` +
      (business ? `עסק/רשת: ${business}\n` : "") +
      `טלפון: ${phone}` +
      (note ? `\nהערה: ${note}` : "");

    // פתיחת וואטסאפ עם הפרטים מוכנים מראש
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setTimeout(() => setSending(false), 1200);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="lead-name" className="mb-1.5 block text-sm font-medium text-white/80">
          שם מלא <span className="text-brand-cyan-bright">*</span>
        </label>
        <input
          id="lead-name"
          ref={nameRef}
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, name: validate().name }))}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "lead-name-err" : undefined}
          placeholder="ישראל ישראלי"
          className={`${inputBase} ${errors.name ? "border-red-400/70" : "border-white/12"}`}
        />
        {errors.name && (
          <p id="lead-name-err" role="alert" className="mt-1.5 text-sm text-red-300">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="lead-business" className="mb-1.5 block text-sm font-medium text-white/80">
          שם העסק / הרשת
        </label>
        <input
          id="lead-business"
          type="text"
          autoComplete="organization"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="לדוגמה: רשת סופרמרקטים"
          className={`${inputBase} border-white/12`}
        />
      </div>

      <div>
        <label htmlFor="lead-phone" className="mb-1.5 block text-sm font-medium text-white/80">
          טלפון <span className="text-brand-cyan-bright">*</span>
        </label>
        <input
          id="lead-phone"
          ref={phoneRef}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, phone: validate().phone }))}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "lead-phone-err" : undefined}
          placeholder="050-000-0000"
          className={`${inputBase} ${errors.phone ? "border-red-400/70" : "border-white/12"}`}
        />
        {errors.phone && (
          <p id="lead-phone-err" role="alert" className="mt-1.5 text-sm text-red-300">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="lead-note" className="mb-1.5 block text-sm font-medium text-white/80">
          הערה (לא חובה)
        </label>
        <textarea
          id="lead-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="כמה סניפים? מתי נוח לחזור אליכם?"
          className="w-full rounded-xl border border-white/12 bg-white/[0.04] p-4 text-base text-white placeholder-white/35 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ink-800"
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-money text-base font-bold text-ink-950 shadow-glow transition-all hover:brightness-110 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-money focus-visible:ring-offset-2 focus-visible:ring-offset-ink-800"
      >
        {sending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> פותח וואטסאפ…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> שליחה וקבלת הדגמה
          </>
        )}
      </button>

      <p className="text-center text-xs text-white/45">
        בלחיצה תיפתח שיחת וואטסאפ עם הפרטים מוכנים — רק ללחוץ "שלח".
      </p>
    </form>
  );
}
