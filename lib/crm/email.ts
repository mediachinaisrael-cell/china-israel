import { Resend } from "resend";
import type { CreateLeadInput } from "./db";
import { contact } from "@/lib/site";
import { landingPages } from "@/lib/landing-pages";

function sourceLabel(slug: string): string {
  return landingPages.find((p) => p.slug === slug)?.title ?? slug;
}

/**
 * שולח מייל התראה על ליד חדש. לא-קריטי בכוונה: כשל בשליחת המייל
 * לא אמור למנוע את שמירת הליד ב-CRM (שנחשב מקור האמת).
 */
export async function sendLeadNotification(lead: CreateLeadInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const domain = process.env.RESEND_EMAIL_DOMAIN;
  if (!apiKey || !domain) {
    console.error("[email] RESEND_API_KEY / RESEND_EMAIL_DOMAIN not set — skipping notification");
    return;
  }

  const resend = new Resend(apiKey);
  const utmParts = [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean);

  const html = `
    <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
      <h2 style="color: #0EA5E9;">ליד חדש מדף הנחיתה 🎯</h2>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 6px 0; color: #666;">שם מלא:</td><td style="padding: 6px 0; font-weight: bold;">${lead.fullName}</td></tr>
        <tr><td style="padding: 6px 0; color: #666;">טלפון:</td><td style="padding: 6px 0; font-weight: bold;">${lead.phone}</td></tr>
        ${lead.businessName ? `<tr><td style="padding: 6px 0; color: #666;">עסק:</td><td style="padding: 6px 0;">${lead.businessName}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; color: #666;">מקור:</td><td style="padding: 6px 0;">${sourceLabel(lead.sourceSlug)}${utmParts.length ? ` (${utmParts.join(" · ")})` : ""}</td></tr>
        ${lead.initialMessage ? `<tr><td style="padding: 6px 0; color: #666;">הערה:</td><td style="padding: 6px 0;">${lead.initialMessage}</td></tr>` : ""}
      </table>
      <p style="margin-top: 20px; font-size: 13px; color: #999;">
        הליד נשמר גם ב-CRM לניהול לידים.
      </p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: `דפי נחיתה China Israel <leads@${domain}>`,
      to: contact.email,
      subject: `ליד חדש: ${lead.fullName} — ${sourceLabel(lead.sourceSlug)}`,
      html,
    });
    if (error) {
      console.error("[email] Resend returned an error:", error);
    }
  } catch (err) {
    console.error("[email] failed to send lead notification:", err);
  }
}
