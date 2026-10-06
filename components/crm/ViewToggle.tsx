import Link from "next/link";
import { Table2, LayoutGrid } from "lucide-react";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

type ViewToggleProps = {
  searchParams: Record<string, string | undefined>;
  view: "table" | "board";
};

function hrefFor(searchParams: Record<string, string | undefined>, view: "table" | "board") {
  const params = new URLSearchParams(
    Object.fromEntries(
      Object.entries(searchParams).filter(([k, v]) => v !== undefined && k !== "view"),
    ) as Record<string, string>,
  );
  if (view !== "table") params.set("view", view);
  const qs = params.toString();
  return qs ? `/crm?${qs}` : "/crm";
}

export default function ViewToggle({ searchParams, view }: ViewToggleProps) {
  const lang = getLang();
  return (
    <div className="inline-flex rounded-lg border border-crm-border bg-crm-surface p-0.5 shadow-card-light">
      <Link
        href={hrefFor(searchParams, "table")}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors ${
          view === "table" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-50"
        }`}
      >
        <Table2 className="h-4 w-4" />
        {t(lang, "view.table")}
      </Link>
      <Link
        href={hrefFor(searchParams, "board")}
        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors ${
          view === "board" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-50"
        }`}
      >
        <LayoutGrid className="h-4 w-4" />
        {t(lang, "view.board")}
      </Link>
    </div>
  );
}
