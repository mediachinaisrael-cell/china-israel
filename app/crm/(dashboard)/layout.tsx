import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/crm/LogoutButton";
import LandingPagesMenu from "@/components/crm/LandingPagesMenu";
import LangToggle from "@/components/crm/LangToggle";
import { getCrmAccess } from "@/lib/crm/access";
import { CurrentUserProvider } from "@/lib/crm/CurrentUserContext";
import { LangProvider } from "@/lib/crm/LangContext";
import { getLang } from "@/lib/crm/lang-server";
import { t, dirFor } from "@/lib/crm/i18n";

export const metadata: Metadata = {
  title: "CRM · China Israel Group",
  robots: { index: false, follow: false },
};

export default async function CrmLayout({ children }: { children: React.ReactNode }) {
  const access = await getCrmAccess();
  if (!access) redirect("/crm/login");
  const session = access.session;
  const lang = getLang();
  const dir = dirFor(lang);

  return (
    <LangProvider value={lang}>
      <div dir={dir} lang={lang} className="min-h-screen bg-crm-bg font-sans text-slate-900">
        <div className="h-1 w-full bg-gradient-to-l from-crm-accent via-fuchsia-500 to-sky-400" />
        <header className="border-b border-crm-border bg-crm-surface">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/crm" className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-crm-accent text-sm font-black text-white">C</span>
                <span className="sm:hidden">CRM</span>
                <span className="hidden sm:inline">{t(lang, "nav.crm")}</span>
              </Link>
              <Link href="/crm/board" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                {t(lang, "nav.board")}
              </Link>
              <Link href="/crm/add-lead" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                {t(lang, "nav.addLead")}
              </Link>
              <Link href="/crm/content" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                {t(lang, "nav.content")}
              </Link>
              <LandingPagesMenu />
              {session.isAdmin && (
                <Link href="/crm/users" className="text-sm font-medium text-slate-600 hover:text-slate-900">
                  {t(lang, "nav.users")}
                </Link>
              )}
            </div>
            <div className="flex items-center gap-3">
              <LangToggle />
              <span className="text-sm text-crm-muted">
                {t(lang, "nav.hello")}, {session.name}
              </span>
              <LogoutButton />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-8">
          <CurrentUserProvider value={{ name: session.name, isAdmin: session.isAdmin, allowedSources: access.allowedSources }}>
            {children}
          </CurrentUserProvider>
        </main>
      </div>
    </LangProvider>
  );
}
