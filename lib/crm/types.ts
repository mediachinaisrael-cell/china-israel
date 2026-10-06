import type { LeadStatus } from "./statuses";

export type LeadNote = {
  text: string;
  author: string;
  createdAt: string;
};

export type LeadStatusChange = {
  from: LeadStatus | null;
  to: LeadStatus;
  changedBy: string | null;
  changedAt: string;
};

export type Lead = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  businessName: string | null;
  industry: string | null;
  initialMessage: string | null;
  sourceSlug: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  landingUrl: string | null;
  status: LeadStatus;
  assignedTo: string | null;
  notes: LeadNote[];
  statusHistory: LeadStatusChange[];
  createdAt: string;
  updatedAt: string;
  /** תזכורת follow-up: מתי לחזור אל הליד (ISO) + הערה. null = אין תזכורת */
  nextFollowupAt: string | null;
  followupNote: string | null;
  dealValue: number | null;
  dealProbability: "low" | "medium" | "high" | null;
};

/** גוף הבקשה שהטופס בדף הנחיתה שולח כדי ליצור ליד חדש */
export type CreateLeadPayload = {
  fullName: string;
  phone: string;
  email?: string;
  businessName?: string;
  industry?: string;
  initialMessage?: string;
  sourceSlug: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  landingUrl?: string;
  /** CAPI dedupe + match keys — נשלחים מהטופס בצד הלקוח */
  eventId?: string;
  fbp?: string;
  fbc?: string;
};

/** גוף בקשת עדכון ליד (שינוי סטטוס / הוספת הערה / שינוי מטפל) — מי בדיוק
 * ביצע את השינוי (author/changedBy) נגזר תמיד מהסשן המחובר בשרת, לא מכאן */
export type UpdateLeadPayload = {
  status?: LeadStatus;
  assignedTo?: string;
  addNote?: { text: string };
  /** תזכורת follow-up: {at,note} לקביעה, null לניקוי, undefined = ללא שינוי */
  setFollowup?: { at: string; note?: string } | null;
  /** מעקב עסקה: מספר לקביעה, null לניקוי, undefined = ללא שינוי */
  dealValue?: number | null;
  dealProbability?: "low" | "medium" | "high" | null;
};
