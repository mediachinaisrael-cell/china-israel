import { LEAD_STATUSES } from "@/lib/crm/statuses";
import type { CrmUser } from "@/lib/crm/users";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

type LeadFiltersProps = {
  defaultValues: {
    search?: string;
    status?: string;
    source?: string;
    assignedTo?: string;
    from?: string;
    to?: string;
  };
  users: CrmUser[];
};

/** טופס סינון פשוט מבוסס GET — עובד גם בלי JavaScript */
export default function LeadFilters({ defaultValues, users }: LeadFiltersProps) {
  const lang = getLang();
  const fieldClass =
    "h-12 rounded-lg border border-crm-border bg-crm-surface px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400";

  return (
    <form
      method="get"
      className="grid grid-cols-2 gap-3 rounded-2xl border border-crm-border bg-crm-surface p-4 shadow-card-light sm:grid-cols-3 lg:grid-cols-6"
    >
      <input
        type="text"
        name="search"
        defaultValue={defaultValues.search}
        placeholder={t(lang, "filters.searchPh")}
        className={`${fieldClass} col-span-2`}
      />
      <select name="status" defaultValue={defaultValues.status ?? ""} className={fieldClass}>
        <option value="">{t(lang, "filters.allStatuses")}</option>
        {LEAD_STATUSES.map((s) => (
          <option key={s} value={s}>
            {t(lang, "status." + s)}
          </option>
        ))}
      </select>
      {/* המקור נבחר בטאבים שבראש הדף; שומרים אותו כאן כשדה מוסתר כדי
          שלא יאבד כשמפעילים את שאר הסינונים (הטופס הוא GET). */}
      {defaultValues.source ? (
        <input type="hidden" name="source" value={defaultValues.source} />
      ) : null}
      <select name="assignedTo" defaultValue={defaultValues.assignedTo ?? ""} className={fieldClass}>
        <option value="">{t(lang, "filters.allTeam")}</option>
        {users.map((u) => (
          <option key={u.id} value={u.name}>
            {u.name}
          </option>
        ))}
      </select>
      <div className="col-span-2 flex flex-col gap-2 sm:col-span-1 sm:flex-row lg:col-span-2">
        <input
          type="date"
          name="from"
          defaultValue={defaultValues.from}
          className={`${fieldClass} flex-1`}
        />
        <input
          type="date"
          name="to"
          defaultValue={defaultValues.to}
          className={`${fieldClass} flex-1`}
        />
      </div>
      <div className="col-span-full flex justify-end gap-2">
        <a
          href={defaultValues.source ? `/crm?source=${defaultValues.source}` : "/crm"}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-crm-border px-4 text-sm font-medium text-crm-muted transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
        >
          {t(lang, "filters.reset")}
        </a>
        <button
          type="submit"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
        >
          {t(lang, "filters.apply")}
        </button>
      </div>
    </form>
  );
}
