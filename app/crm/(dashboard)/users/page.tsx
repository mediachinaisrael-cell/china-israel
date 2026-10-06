import { notFound } from "next/navigation";
import BackButton from "@/components/crm/BackButton";
import { cookies } from "next/headers";
import { CRM_COOKIE_NAME, verifySessionToken } from "@/lib/crm/auth";
import { listCrmUsers } from "@/lib/crm/users";
import UsersManager from "@/components/crm/UsersManager";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const session = await verifySessionToken(
    (await cookies()).get(CRM_COOKIE_NAME)?.value,
  );

  if (!session?.isAdmin) {
    notFound();
  }

  const users = await listCrmUsers();
  const lang = getLang();

  return (
    <div className="space-y-6">
      <BackButton label={t(lang, "lead.back")} />

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t(lang, "usersPage.title")}</h1>
        <p className="mt-1 text-sm text-crm-muted">{t(lang, "usersPage.subtitle")}</p>
      </div>

      <UsersManager users={users} />
    </div>
  );
}
