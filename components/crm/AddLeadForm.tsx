"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload, Loader2, AlertCircle, Sparkles, Check } from "lucide-react";
import { landingPages } from "@/lib/landing-pages";
import { useT } from "@/lib/crm/LangContext";

/**
 * טופס הוספת ליד ידנית ל-CRM, עם אפשרות להעלות צילום מסך של ליד מ-Meta
 * וה-AI ממלא את השדות אוטומטית (שם / טלפון / אימייל).
 */

const PARSE_ERROR_KEYS: Record<string, string> = {
  not_configured: "addLead.err.not_configured",
  bad_api_key: "addLead.err.bad_api_key",
  ai_error: "addLead.err.ai_error",
  parse_failed: "addLead.err.parse_failed",
  network_error: "addLead.err.network_error",
  file_too_large: "addLead.err.file_too_large",
  invalid_upload: "addLead.err.invalid_upload",
};

export default function AddLeadForm() {
  const router = useRouter();
  const t = useT();
  const fileRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [sourceSlug, setSourceSlug] = useState("digital-signage");
  const [note, setNote] = useState("");

  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsedOk, setParsedOk] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function handleFile(file: File) {
    setParseError(null);
    setParsedOk(false);
    setPreviewUrl(URL.createObjectURL(file));
    setParsing(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/content/parse-screenshot", { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const key = PARSE_ERROR_KEYS[data?.error];
        setParseError(key ? t(key) : t("addLead.err.generic"));
        return;
      }
      const lead = data.lead ?? {};
      if (lead.fullName) setFullName(lead.fullName);
      if (lead.phone) setPhone(lead.phone);
      if (lead.email) setEmail(lead.email);
      setParsedOk(true);
      if (!lead.fullName && !lead.phone && !lead.email) {
        setParseError(t("addLead.err.noDetails"));
        setParsedOk(false);
      }
    } catch {
      setParseError(t("addLead.err.readError"));
    } finally {
      setParsing(false);
    }
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaveError(null);
    if (!fullName.trim() || !phone.trim()) {
      setSaveError(t("addLead.err.required"));
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          businessName: businessName.trim() || undefined,
          initialMessage: note.trim() || undefined,
          sourceSlug,
          utmSource: "manual",
          utmMedium: "crm",
        }),
      });
      if (!res.ok) throw new Error("request failed");
      const { lead } = await res.json();
      router.push(`/crm/${lead.id}`);
    } catch {
      setSaveError(t("addLead.err.saveFailed"));
      setSaving(false);
    }
  }

  const inputClass =
    "w-full h-12 rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-crm-accent";
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* ===== צד ימין: העלאת צילום ===== */}
      <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-crm-accent" />
          <h2 className="text-sm font-semibold text-slate-900">{t("addLead.ocr.title")}</h2>
        </div>
        <p className="mt-1 text-xs text-crm-muted">{t("addLead.ocr.subtitle")}</p>

        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={onFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={parsing}
          className="mt-4 flex min-h-[120px] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-crm-border bg-crm-bg px-4 py-6 text-center transition-colors hover:border-crm-accent hover:bg-crm-accent-soft disabled:opacity-60"
        >
          {parsing ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-crm-accent" />
              <span className="text-sm font-medium text-slate-700">{t("addLead.ocr.reading")}</span>
            </>
          ) : (
            <>
              <Upload className="h-7 w-7 text-crm-muted" />
              <span className="text-sm font-medium text-slate-700">{t("addLead.ocr.clickUpload")}</span>
              <span className="text-xs text-crm-muted">{t("addLead.ocr.fileHint")}</span>
            </>
          )}
        </button>

        {parsedOk && (
          <p className="mt-3 flex items-center gap-1.5 text-sm text-emerald-600">
            <Check className="h-4 w-4" />
            {t("addLead.ocr.filled")}
          </p>
        )}
        {parseError && (
          <p role="alert" className="mt-3 flex items-start gap-1.5 text-sm text-rose-600">
            <AlertCircle className="h-4 w-4 flex-none mt-0.5" />
            {parseError}
          </p>
        )}

        {previewUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt={t("addLead.ocr.previewAlt")}
            className="mt-4 max-h-64 w-full rounded-lg border border-crm-border object-contain"
          />
        )}
      </div>

      {/* ===== צד שמאל: הטופס ===== */}
      <form
        onSubmit={onSubmit}
        className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light"
      >
        <h2 className="text-sm font-semibold text-slate-900">{t("addLead.form.title")}</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className={labelClass}>{t("addLead.form.fullName")}</label>
            <input
              className={inputClass}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t("addLead.form.fullNamePh")}
            />
          </div>
          <div>
            <label className={labelClass}>{t("addLead.form.phone")}</label>
            <input
              className={inputClass}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              placeholder="050-000-0000"
            />
          </div>
          <div>
            <label className={labelClass}>{t("addLead.form.email")}</label>
            <input
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              inputMode="email"
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className={labelClass}>{t("addLead.form.business")}</label>
            <input
              className={inputClass}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder={t("addLead.form.optional")}
            />
          </div>
          <div>
            <label className={labelClass}>{t("addLead.form.source")}</label>
            <select
              className={inputClass}
              value={sourceSlug}
              onChange={(e) => setSourceSlug(e.target.value)}
            >
              {landingPages.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>{t("addLead.form.note")}</label>
            <textarea
              className="w-full min-h-[72px] rounded-lg border border-crm-border bg-crm-surface px-3 py-2 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-crm-accent"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("addLead.form.notePh")}
            />
          </div>
        </div>

        {saveError && (
          <p role="alert" className="mt-4 flex items-center gap-1.5 text-sm text-rose-600">
            <AlertCircle className="h-4 w-4" />
            {saveError}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-crm-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t("addLead.form.saving")}
            </>
          ) : (
            t("addLead.form.submit")
          )}
        </button>
      </form>
    </div>
  );
}
