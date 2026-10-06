import Link from "next/link";

type StatCardProps = {
  label: string;
  count: number;
  colorClass: string;
  /** קישור לדשבורד מסונן לפי הסטטוס הזה */
  href: string;
  active?: boolean;
};

/** ערכת צבע מלאה לכל סטטוס — רקע עדין, נקודת חיווי, וטקסט מספר */
const TONE: Record<string, { bg: string; ring: string; dot: string; num: string }> = {
  "text-slate-700":   { bg: "bg-slate-50",   ring: "ring-slate-200",   dot: "bg-slate-400",   num: "text-slate-700" },
  "text-sky-700":     { bg: "bg-sky-50",     ring: "ring-sky-200",     dot: "bg-sky-500",     num: "text-sky-600" },
  "text-amber-700":   { bg: "bg-amber-50",   ring: "ring-amber-200",   dot: "bg-amber-500",   num: "text-amber-600" },
  "text-orange-700":  { bg: "bg-orange-50",  ring: "ring-orange-200",  dot: "bg-orange-500",  num: "text-orange-600" },
  "text-emerald-700": { bg: "bg-emerald-50", ring: "ring-emerald-200", dot: "bg-emerald-500", num: "text-emerald-600" },
  "text-rose-700":    { bg: "bg-rose-50",    ring: "ring-rose-200",    dot: "bg-rose-500",    num: "text-rose-600" },
};

export default function StatCard({ label, count, colorClass, href, active }: StatCardProps) {
  const t = TONE[colorClass] ?? TONE["text-slate-700"];
  return (
    <Link
      href={href}
      className={`group block rounded-2xl p-5 ring-1 transition-all hover:-translate-y-0.5 hover:shadow-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crm-accent focus-visible:ring-offset-2 ${
        active ? "bg-crm-accent-soft ring-crm-accent" : `${t.bg} ${t.ring} hover:ring-crm-accent/50`
      }`}
    >
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${t.dot}`} />
        <p className="text-sm font-medium text-slate-500">{label}</p>
      </div>
      <p className={`mt-3 text-4xl font-extrabold tabular-nums tracking-tight ${active ? "text-crm-accent" : t.num}`}>{count}</p>
    </Link>
  );
}
