/**
 * שליחת אירוע Meta Pixel אמינה מצד הלקוח + עזרים ל-CAPI dedupe.
 *
 * הבעיה שזה פותר: קריאה ישירה ל-window.fbq בזמן שליחת הטופס נכשלת בשקט
 * אם סקריפט הפיקסל (fbevents.js, נטען strategy="afterInteractive") עדיין
 * לא סיים להיטען. במקרה כזה הליד נשמר ב-CRM אבל Meta לא רושמת המרה,
 * ולכן הקמפיין לא מבצע אופטימיזציה ללידים. כאן אנחנו מנסים כמה פעמים
 * במשך זמן קצר עד שהפיקסל זמין, ומשתמשים ב-eventID כדי ש-Meta תמזג
 * (dedupe) בין האירוע הזה לאירוע ה-CAPI שנשלח מהשרת עבור אותו ליד.
 */

/** מזהה אירוע ייחודי — נשלח גם לדפדפן וגם לשרת כדי למנוע ספירה כפולה */
export function newEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `lead_${crypto.randomUUID()}`;
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

/** קורא ערך cookie בצד הלקוח (למשל _fbp / _fbc של Meta) */
export function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/**
 * שולח אירוע פיקסל מצד הלקוח עם eventID (ל-dedupe מול CAPI).
 * מנסה שוב עד maxWaitMs אם fbq עדיין לא נטען.
 */
export function trackPixelEvent(eventName: string, eventId?: string, maxWaitMs = 4000): void {
  if (typeof window === "undefined") return;

  const start = Date.now();
  const attempt = () => {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === "function") {
      if (eventId) fbq("track", eventName, {}, { eventID: eventId });
      else fbq("track", eventName);
      return;
    }
    if (Date.now() - start < maxWaitMs) {
      setTimeout(attempt, 300);
    } else {
      console.warn(`[pixel] fbq unavailable after ${maxWaitMs}ms — "${eventName}" not sent`);
    }
  };
  attempt();
}
