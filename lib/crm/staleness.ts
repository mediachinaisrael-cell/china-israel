import type { Lead } from "./types";

/** ליד נחשב "תקוע" אם הוא לא סגור/לא רלוונטי, ולא נגעו בו X ימים */
export const STALE_DAYS = 3;

export function isStaleLead(lead: Lead): boolean {
  if (lead.status === "closed_won" || lead.status === "not_relevant") return false;
  const daysSinceUpdate = (Date.now() - new Date(lead.updatedAt).getTime()) / (1000 * 60 * 60 * 24);
  return daysSinceUpdate > STALE_DAYS;
}
