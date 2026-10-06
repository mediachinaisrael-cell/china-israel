"use client";

import { STATUS_COLORS, type LeadStatus } from "@/lib/crm/statuses";
import { useT } from "@/lib/crm/LangContext";

export default function StatusBadge({ status }: { status: LeadStatus }) {
  const t = useT();
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_COLORS[status]}`}
    >
      {t(`status.${status}`)}
    </span>
  );
}
