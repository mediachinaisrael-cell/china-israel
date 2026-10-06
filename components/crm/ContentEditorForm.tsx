"use client";

import { useRef, useState } from "react";
import { Save, Loader2, CheckCircle2, AlertCircle, Upload, X, ImageOff } from "lucide-react";
import type { PageContent } from "@/lib/content/cash-on-cloud.defaults";
import { useT } from "@/lib/crm/LangContext";

const inputClass =
  "h-12 w-full rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400";
const textareaClass =
  "w-full rounded-lg border border-crm-border bg-crm-surface p-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400";
const labelClass = "mb-1.5 block text-sm font-medium text-slate-600";
const sectionClass = "rounded-xl border border-crm-border bg-crm-surface p-5";

type ImageCategory = "heroOverride" | "product" | "installations" | "clientLogos";

export default function ContentEditorForm({ initialContent }: { initialContent: PageContent }) {
  const t = useT();
  const [content, setContent] = useState<PageContent>(initialContent);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(false);

  function setField<K extends keyof PageContent>(key: K, value: PageContent[K]) {
    setContent((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  async function handleSaveText(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(false);
    setSaved(false);
    try {
      const res = await fetch("/api/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          heroHeadlineLine1: content.heroHeadlineLine1,
          heroHeadlineLine2: content.heroHeadlineLine2,
          heroSubheadline: content.heroSubheadline,
          problems: content.problems,
          steps: content.steps,
          whyUs: content.whyUs,
          results: content.results,
          heroImagePosition: content.heroImagePosition,
        }),
      });
      if (!res.ok) throw new Error("request failed");
      setSaved(true);
    } catch (err) {
      console.error("[ContentEditorForm] failed to save text:", err);
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  function setImages(images: PageContent["images"]) {
    setContent((prev) => ({ ...prev, images }));
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSaveText} className="space-y-6">
        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.hero.title")}</h2>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>{t("content.hero.line1")}</label>
              <input
                type="text"
                className={inputClass}
                value={content.heroHeadlineLine1}
                onChange={(e) => setField("heroHeadlineLine1", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{t("content.hero.line2")}</label>
              <input
                type="text"
                className={inputClass}
                value={content.heroHeadlineLine2}
                onChange={(e) => setField("heroHeadlineLine2", e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>{t("content.hero.sub")}</label>
              <textarea
                rows={3}
                className={textareaClass}
                value={content.heroSubheadline}
                onChange={(e) => setField("heroSubheadline", e.target.value)}
              />
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.heroPos.title")}</h2>
          <p className="mb-4 text-sm text-crm-muted">{t("content.heroPos.note")}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>
                {t("content.heroPos.x")} — {content.heroImagePosition.x}px
              </label>
              <input
                type="range"
                min={-50}
                max={300}
                step={4}
                value={content.heroImagePosition.x}
                onChange={(e) =>
                  setField("heroImagePosition", { ...content.heroImagePosition, x: Number(e.target.value) })
                }
                className="h-11 w-full"
              />
            </div>
            <div>
              <label className={labelClass}>
                {t("content.heroPos.y")} — {content.heroImagePosition.y}px
              </label>
              <input
                type="range"
                min={-100}
                max={100}
                step={4}
                value={content.heroImagePosition.y}
                onChange={(e) =>
                  setField("heroImagePosition", { ...content.heroImagePosition, y: Number(e.target.value) })
                }
                className="h-11 w-full"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => setField("heroImagePosition", { x: 128, y: 0 })}
            className="mt-3 text-sm font-medium text-sky-700 hover:underline"
          >
            {t("content.heroPos.reset")}
          </button>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.problems.title")}</h2>
          <div className="space-y-3">
            {content.problems.map((p, i) => (
              <input
                key={i}
                type="text"
                className={inputClass}
                value={p}
                onChange={(e) =>
                  setField(
                    "problems",
                    content.problems.map((v, idx) => (idx === i ? e.target.value : v)),
                  )
                }
              />
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.steps.title")}</h2>
          <div className="space-y-4">
            {content.steps.map((s, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[10rem_1fr]">
                <input
                  type="text"
                  placeholder={t("content.steps.stepTitle")}
                  className={inputClass}
                  value={s.title}
                  onChange={(e) =>
                    setField(
                      "steps",
                      content.steps.map((v, idx) => (idx === i ? { ...v, title: e.target.value } : v)),
                    )
                  }
                />
                <input
                  type="text"
                  placeholder={t("content.steps.stepText")}
                  className={inputClass}
                  value={s.text}
                  onChange={(e) =>
                    setField(
                      "steps",
                      content.steps.map((v, idx) => (idx === i ? { ...v, text: e.target.value } : v)),
                    )
                  }
                />
              </div>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.whyUs.title")}</h2>
          <div className="space-y-3">
            {content.whyUs.map((w, i) => (
              <input
                key={i}
                type="text"
                className={inputClass}
                value={w}
                onChange={(e) =>
                  setField(
                    "whyUs",
                    content.whyUs.map((v, idx) => (idx === i ? e.target.value : v)),
                  )
                }
              />
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t("content.results.title")}</h2>
          <div className="space-y-3">
            {content.results.map((r, i) => (
              <input
                key={i}
                type="text"
                className={inputClass}
                value={r}
                onChange={(e) =>
                  setField(
                    "results",
                    content.results.map((v, idx) => (idx === i ? e.target.value : v)),
                  )
                }
              />
            ))}
          </div>
        </section>

        {error && (
          <p role="alert" className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {t("content.saveFailed")}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-12 min-w-[10rem] cursor-pointer items-center justify-center gap-2 rounded-lg bg-sky-600 px-6 text-base font-bold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> {t("content.saving")}
            </>
          ) : saved ? (
            <>
              <CheckCircle2 className="h-5 w-5" /> {t("content.saved")}
            </>
          ) : (
            <>
              <Save className="h-5 w-5" /> {t("content.saveTexts")}
            </>
          )}
        </button>
      </form>

      <ImageSection
        titleKey="content.img.heroOverride"
        category="heroOverride"
        single
        images={content.images.heroOverride ? [content.images.heroOverride] : []}
        onChange={(urls) => setImages({ ...content.images, heroOverride: urls[0] ?? null })}
      />
      <ImageSection
        titleKey="content.img.product"
        category="product"
        images={content.images.product}
        onChange={(urls) => setImages({ ...content.images, product: urls })}
      />
      <ImageSection
        titleKey="content.img.installations"
        category="installations"
        images={content.images.installations}
        onChange={(urls) => setImages({ ...content.images, installations: urls })}
      />
      <ImageSection
        titleKey="content.img.clientLogos"
        category="clientLogos"
        images={content.images.clientLogos}
        onChange={(urls) => setImages({ ...content.images, clientLogos: urls })}
      />
    </div>
  );
}

function ImageSection({
  titleKey,
  category,
  images,
  onChange,
  single = false,
}: {
  titleKey: string;
  category: ImageCategory;
  images: string[];
  onChange: (urls: string[]) => void;
  single?: boolean;
}) {
  const t = useT();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);
      const res = await fetch("/api/content/images", { method: "POST", body: formData });
      if (res.status === 501) {
        setError(t("content.img.blobNeeded"));
        return;
      }
      if (!res.ok) throw new Error("upload failed");
      const data = (await res.json()) as { url: string };
      onChange(single ? [data.url] : [...images, data.url]);
    } catch (err) {
      console.error("[ImageSection] upload failed:", err);
      setError(t("content.img.uploadFailed"));
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(url: string) {
    try {
      const res = await fetch("/api/content/images", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, category }),
      });
      if (!res.ok) throw new Error("delete failed");
      onChange(images.filter((u) => u !== url));
    } catch (err) {
      console.error("[ImageSection] delete failed:", err);
      setError(t("content.img.deleteFailed"));
    }
  }

  return (
    <section className={sectionClass}>
      <h2 className="mb-4 font-display text-lg font-bold text-slate-900">{t(titleKey)}</h2>

      {images.length === 0 && (
        <p className="mb-4 flex items-center gap-2 text-sm text-crm-muted">
          <ImageOff className="h-4 w-4" />
          {single ? t("content.img.emptySingle") : t("content.img.emptyMulti")}
        </p>
      )}

      {images.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-3">
          {images.map((url) => (
            <div key={url} className="group relative h-28 w-28 overflow-hidden rounded-lg border border-crm-border bg-crm-bg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => handleDelete(url)}
                aria-label={t("content.img.removeAria")}
                className="absolute right-1 top-1 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-rose-600 shadow-sm transition-opacity hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-crm-border bg-crm-bg px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {uploading ? t("content.img.uploading") : single ? t("content.img.uploadReplace") : t("content.img.upload")}
      </button>

      {error && (
        <p role="alert" className="mt-2 flex items-center gap-2 text-sm text-rose-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </section>
  );
}
