"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Activity, Store } from "lucide-react";

type Deposit = {
  id: number;
  branch: string;
  employee: string;
  amount: number;
  time: string;
};

const BRANCHES = [
  "סניף דיזנגוף",
  "סניף רמת אביב",
  "סניף ראשל״צ",
  "סניף חיפה מרכז",
  "סניף הרצליה",
  "סניף באר שבע",
  "סניף נתניה",
  "סניף מודיעין",
];
const EMPLOYEES = ["דנה כ.", "מאור ל.", "רוני ש.", "יוסי א.", "ליאת מ.", "עומר ט."];

// שורות פתיחה קבועות — זהות בשרת ובלקוח (מונע אי-התאמת hydration)
const SEED: Deposit[] = [
  { id: 1, branch: "סניף דיזנגוף", employee: "דנה כ.", amount: 3120, time: "09:41" },
  { id: 2, branch: "סניף חיפה מרכז", employee: "מאור ל.", amount: 1840, time: "09:39" },
  { id: 3, branch: "סניף הרצליה", employee: "רוני ש.", amount: 5280, time: "09:36" },
  { id: 4, branch: "סניף נתניה", employee: "ליאת מ.", amount: 940, time: "09:34" },
];
const SEED_TOTAL = 184350;

function shekel(n: number) {
  return "₪" + n.toLocaleString("he-IL");
}

export default function LiveDashboard() {
  const [rows, setRows] = useState<Deposit[]>(SEED);
  const [total, setTotal] = useState(SEED_TOTAL);
  const idRef = useRef(100);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = setInterval(() => {
      const amount = (Math.floor(Math.random() * 48) + 6) * 100; // 600–5400
      const now = new Date();
      const time = now.toLocaleTimeString("he-IL", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const next: Deposit = {
        id: idRef.current++,
        branch: BRANCHES[Math.floor(Math.random() * BRANCHES.length)],
        employee: EMPLOYEES[Math.floor(Math.random() * EMPLOYEES.length)],
        amount,
        time,
      };
      setRows((prev) => [next, ...prev].slice(0, 4));
      setTotal((t) => t + amount);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass relative overflow-hidden p-5 shadow-glow sm:p-6">
      {/* כותרת הלוח */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-money opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-money" />
          </span>
          <span className="text-sm font-semibold text-white">
            מרכז הבקרה
          </span>
          <span className="text-xs text-white/45">· זמן אמת</span>
        </div>
        <Activity className="h-4 w-4 text-brand-cyan-bright" aria-hidden />
      </div>

      {/* סך הפקדות */}
      <div className="mt-5">
        <p className="text-xs text-white/50">סך הפקדות היום</p>
        <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-white tabular sm:text-4xl">
          {shekel(total)}
        </p>
      </div>

      {/* פיד הפקדות חי */}
      <div className="mt-5 space-y-2" aria-hidden>
        {rows.map((d, i) => (
          <div
            key={d.id}
            className={`flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3.5 py-2.5 ${
              i === 0 ? "animate-slide-in-row" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-cyan/12 text-brand-cyan-bright">
                <Store className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {d.branch}
                </p>
                <p className="truncate text-xs text-white/45">
                  {d.employee} · {d.time}
                </p>
              </div>
            </div>
            <span className="font-mono text-sm font-semibold text-money tabular">
              +{shekel(d.amount)}
            </span>
          </div>
        ))}
      </div>

      {/* שורת סטטוס */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/8 pt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-money/12 px-3 py-1 text-xs font-medium text-money">
          <ShieldCheck className="h-3.5 w-3.5" />0 פערים
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/6 px-3 py-1 text-xs text-white/65">
          12 קופות מחוברות
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/6 px-3 py-1 text-xs text-white/65">
          תיעוד מלא
        </span>
      </div>
    </div>
  );
}
