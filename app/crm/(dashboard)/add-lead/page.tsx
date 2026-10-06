import BackButton from "@/components/crm/BackButton";
import AddLeadForm from "@/components/crm/AddLeadForm";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

export const dynamic = "force-dynamic";

export default function AddLeadPage() {
  const lang = getLang();
  return (
    <div className="space-y-6">
      <BackButton label={t(lang, "lead.back")} />

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{t(lang, "addLeadPage.title")}</h1>
        <p className="mt-1 text-sm text-crm-muted">{t(lang, "addLeadPage.subtitle")}</p>
      </div>

      <AddLeadForm />
    </div>
  );
}
