import type { CreateLeadInput } from "./db";
import { landingPages } from "@/lib/landing-pages";
import { toWhatsAppNumber } from "./phone";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

/**
 * שולח התראת ליד חדש להודעת טלגרם — הדרך המהירה לקבל התראה מיידית
 * לנייד. לא-קריטי בכוונה: כשל בשליחה לא מונע את שמירת הליד או התראות אחרות.
 * לא זורק — רושם לוג בלבד (בטוח לקרוא בלי await).
 *
 * דורש שני משתני סביבה:
 *   TELEGRAM_BOT_TOKEN — הטוקן של הבוט (מ-@BotFather)
 *   TELEGRAM_CHAT_ID   — מזהה הצ'אט/קבוצה שאליו לשלוח
 * אם אחד מהם חסר — נשלח warning ולא קורה כלום.
 */
export async function sendLeadTelegram(lead: CreateLeadInput): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.warn("[telegram] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not set — skipping notification");
    return false;
  }

  const utmParts = [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean);
  const waNumber = toWhatsAppNumber(lead.phone);
  const lines = [
    "🎯 *ליד חדש*",
    `👤 ${lead.fullName}`,
    `📞 ${lead.phone}`,
    lead.businessName ? `🏢 ${lead.businessName}` : null,
    `📍 ${sourceLabel(lead.sourceSlug)}${utmParts.length ? ` (${utmParts.join(" · ")})` : ""}`,
    lead.initialMessage ? `💬 ${lead.initialMessage}` : null,
    "",
    `💚 [WhatsApp](https://wa.me/${waNumber})  ·  ☎️ [חיוג](tel:${lead.phone})`,
  ].filter(Boolean);

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "Markdown",
        disable_web_page_preview: true,
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error(`[telegram] sendMessage rejected (${res.status}):`, text);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[telegram] failed to send lead notification:", err);
    return false;
  }
}
