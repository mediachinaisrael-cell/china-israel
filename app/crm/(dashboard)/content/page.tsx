import { getPageContent } from "@/lib/crm/content";
import { mergeContent } from "@/lib/content/cash-on-cloud.defaults";
import ContentEditorForm from "@/components/crm/ContentEditorForm";
import { getLang } from "@/lib/crm/lang-server";
import { t } from "@/lib/crm/i18n";

export const dynamic = "force-dynamic";

export default async function ContentEditorPage() {
  const dbContent = await getPageContent("cash-on-cloud");
  const content = mergeContent(dbContent);
  const lang = getLang();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-slate-900">{t(lang, "contentPage.title")}</h1>
      <p className="mt-1 text-sm text-crm-muted">{t(lang, "contentPage.subtitle")}</p>
      <div className="mt-6">
        <ContentEditorForm initialContent={content} />
      </div>
    </div>
  );
}
