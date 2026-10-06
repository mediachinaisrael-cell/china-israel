"use client";

import { useRef, useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { contact } from "@/lib/site";
import { captureLeadSource } from "@/lib/crm/utm";
import { trackPixelEvent, newEventId, readCookie } from "@/lib/crm/pixel";

type Errors = { name?: string; phone?: string };

type LeadFormProps = {
  sourceSlug: string;
};

const inputBase =
  "h-12 w-full rounded-xl border bg-white px-4 text-base text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white";

const REASSURANCES = [
  "נחזור אליכם בתוך יום עסקים אחד",
  "התאמה אישית לחלל ולעסק שלכם",
  "ללא עלות וללא התחייבות",
];

export default function LeadForm({ sourceSlug }: LeadFormProps) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "נא להזין שם מלא";
    if (phone.replace(/\D/g, "").length < 9) next.phone = "נא להזין מספר טלפון תקין";
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.phone) phoneRef.current?.focus();
      return;
    }

    setSending(true);
    setSubmitFailed(false);

    const source = captureLeadSource(sourceSlug);
    const eventId = newEventId();
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          phone,
          businessName: business || undefined,
          initialMessage: note || undefined,
          eventId,
          fbp: readCookie("_fbp"),
          fbc: readCookie("_fbc"),
          ...source,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSubmitted(true);
      trackPixelEvent("Lead", eventId);
    } catch (err) {
      console.error("[LeadForm] failed to submit lead:", err);
      setSubmitFailed(true);
    } finally {
      setSending(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-money/30 bg-money/10 p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-emerald-600" />
        <h3 className="font-display text-lg font-bold text-slate-900">הפרטים נשלחו בהצלחה!</h3>
        <p className="text-sm text-slate-600">
          קיבלנו את הפרטים שלכם ונחזור אליכם בהקדם האפשרי.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <ul className="mb-2 space-y-1.5">
        {REASSURANCES.map((r) => (
          <li key={r} className="flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-signage-violet" />
            {r}
          </li>
        ))}
      </ul>

      <div>
        <label htmlFor="signage-lead-name" className="mb-1.5 block text-sm font-medium text-slate-700">
          שם מלא <span className="text-signage-violet">*</span>
        </label>
        <input
          id="signage-lead-name"
          ref={nameRef}
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, name: validate().name }))}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "signage-lead-name-err" : undefined}
          placeholder="ישראל ישראלי"
          className={`${inputBase} ${errors.name ? "border-red-400" : "border-slate-300"}`}
        />
        {errors.name && (
          <p id="signage-lead-name-err" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signage-lead-business" className="mb-1.5 block text-sm font-medium text-slate-700">
          שם העסק / הרשת
        </label>
        <input
          id="signage-lead-business"
          type="text"
          autoComplete="organization"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="לדוגמה: רשת חנויות"
          className={`${inputBase} border-slate-300`}
        />
      </div>

      <div>
        <label htmlFor="signage-lead-phone" className="mb-1.5 block text-sm font-medium text-slate-700">
          טלפון <span className="text-signage-violet">*</span>
        </label>
        <input
          id="signage-lead-phone"
          ref={phoneRef}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onBlur={() => setErrors((p) => ({ ...p, phone: validate().phone }))}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "signage-lead-phone-err" : undefined}
          placeholder="050-000-0000"
          className={`${inputBase} ${errors.phone ? "border-red-400" : "border-slate-300"}`}
        />
        {errors.phone && (
          <p id="signage-lead-phone-err" role="alert" className="mt-1.5 text-sm text-red-600">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="signage-lead-note" className="mb-1.5 block text-sm font-medium text-slate-700">
          הערה (לא חובה)
        </label>
        <textarea
          id="signage-lead-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="באיזה סוג מסך אתם מתעניינים? כמה נקודות?"
          className="w-full rounded-xl border border-slate-300 bg-white p-4 text-base text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        />
      </div>

      {submitFailed && (
        <p role="alert" className="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          משהו השתבש בשליחה. נסו שוב, או התקשרו אלינו ל-{contact.phoneDisplay}.
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-signage-violet text-base font-bold text-white shadow-glow-violet transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signage-violet focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        {sending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> שולח…
          </>
        ) : (
          <>
            <Send className="h-5 w-5" /> קבלו ייעוץ והצעת מחיר
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        הייעוץ ללא עלות וללא התחייבות — הפרטים יישלחו אלינו ונחזור אליכם עוד היום.
      </p>
    </form>
  );
}
