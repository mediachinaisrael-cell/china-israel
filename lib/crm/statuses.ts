export const LEAD_STATUSES = [
  "new",
  "in_progress",
  "waiting",
  "needs_followup",
  "closed_won",
  "not_relevant",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "חדש",
  in_progress: "בטיפול",
  waiting: "בהמתנה",
  needs_followup: "צריך לחזור אליו",
  closed_won: "נסגר בהצלחה",
  not_relevant: "לא רלוונטי",
};

/** מחלקות Tailwind לתג הצבעוני של כל סטטוס (רקע + טקסט) */
export const STATUS_COLORS: Record<LeadStatus, string> = {
  new: "bg-slate-100 text-slate-700",
  in_progress: "bg-sky-100 text-sky-700",
  waiting: "bg-amber-100 text-amber-700",
  needs_followup: "bg-orange-100 text-orange-700",
  closed_won: "bg-emerald-100 text-emerald-700",
  not_relevant: "bg-rose-100 text-rose-700",
};

export function isLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}
