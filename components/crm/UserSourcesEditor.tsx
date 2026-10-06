"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { landingPages } from "@/lib/landing-pages";
import { useT } from "@/lib/crm/LangContext";

/**
 * עורך הרשאות קמפיין למשתמש: "כל הקמפיינים" או תת-קבוצה נבחרת.
 * null/ריק = גישה לכל הקמפיינים. שומר דרך PATCH /api/crm-users/{id}.
 */
export default function UserSourcesEditor({
  userId,
  isAdmin,
  allowedSources,
}: {
  userId: string;
  isAdmin: boolean;
  allowedSources: string[] | null;
}) {
  const router = useRouter();
  const t = useT();
  const [selected, setSelected] = useState<string[]>(allowedSources ?? []);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // מנהל תמיד רואה הכל — אין מה לערוך
  if (isAdmin) {
    return <span className="text-xs text-crm-muted">{t("users.allCampaignsAdmin")}</span>;
  }

  const allAccess = selected.length === 0;

  async function save(next: string[]) {
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch(`/api/crm-users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allowedSources: next.length > 0 ? next : null }),
      });
      if (!res.ok) throw new Error("failed");
      setSaved(true);
      setTimeout(() => setSaved(false), 1600);
      router.refresh();
    } catch {
      // שקט — הכפתור פשוט לא יסומן; אפשר לנסות שוב
    } finally {
      setSaving(false);
    }
  }

  function toggle(slug: string) {
    const next = selected.includes(slug) ? selected.filter((s) => s !== slug) : [...selected, slug];
    setSelected(next);
    save(next);
  }
  function setAll() {
    setSelected([]);
    save([]);
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={setAll}
        disabled={saving}
        className={`min-h-[32px] rounded-full px-3 text-xs font-semibold ring-1 transition-colors ${
          allAccess ? "bg-crm-accent text-white ring-crm-accent" : "bg-crm-surface text-slate-500 ring-crm-border hover:ring-crm-accent/50"
        }`}
      >
        {t("users.allCampaigns")}
      </button>
      {landingPages.map((lp) => {
        const on = !allAccess && selected.includes(lp.slug);
        return (
          <button
            key={lp.slug}
            type="button"
            onClick={() => toggle(lp.slug)}
            disabled={saving}
            className={`min-h-[32px] rounded-full px-3 text-xs font-semibold ring-1 transition-colors ${
              on ? "bg-emerald-100 text-emerald-700 ring-emerald-300" : "bg-crm-surface text-slate-500 ring-crm-border hover:ring-crm-accent/50"
            }`}
          >
            {lp.title}
          </button>
        );
      })}
      {saved && <Check className="h-4 w-4 text-emerald-600" />}
    </div>
  );
}
