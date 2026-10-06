"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock } from "lucide-react";
import { t, isLang, DEFAULT_LANG, type Lang, LANG_COOKIE } from "@/lib/crm/i18n";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // השפה נקראת מה-cookie בצד הלקוח — דף הכניסה מחוץ ל-LangProvider של ה-CRM
  const [lang, setLang] = useState<Lang>(DEFAULT_LANG);
  useEffect(() => {
    const match = document.cookie.match(new RegExp("(?:^|; )" + LANG_COOKIE + "=([^;]*)"));
    const val = match ? decodeURIComponent(match[1]) : "";
    if (isLang(val)) setLang(val);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/crm-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setLoading(false);
    if (!res.ok) {
      setError(t(lang, "login.error"));
      return;
    }
    const next = searchParams.get("next") || "/crm";
    router.push(next);
    router.refresh();
  }

  return (
    <div dir={lang === "he" ? "rtl" : "ltr"} className="flex min-h-screen items-center justify-center bg-crm-bg font-sans">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-crm-border bg-crm-surface p-8 shadow-card-light"
      >
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-sky-100 text-sky-700">
          <Lock className="h-6 w-6" />
        </div>
        <h1 className="text-center text-xl font-bold text-slate-900">{t(lang, "login.title")}</h1>
        <p className="mt-1 text-center text-sm text-crm-muted">{t(lang, "login.subtitle")}</p>

        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder={t(lang, "login.username")}
          autoFocus
          autoCapitalize="off"
          autoCorrect="off"
          className="mt-6 h-12 w-full rounded-xl border border-crm-border px-4 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t(lang, "login.password")}
          className="mt-3 h-12 w-full rounded-xl border border-crm-border px-4 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />
        {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 h-12 w-full cursor-pointer rounded-xl bg-sky-600 text-base font-semibold text-white transition-colors hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t(lang, "login.loading") : t(lang, "login.submit")}
        </button>
      </form>
    </div>
  );
}

export default function CrmLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
