/**
 * ממיר מספר טלפון ישראלי (בכל פורמט שהמתקשר הקליד בטופס) לפורמט
 * הבינלאומי שנדרש עבור קישורי wa.me — ללא +, ללא 0 מוביל.
 */
export function toWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("972")) return digits;
  if (digits.startsWith("0")) return `972${digits.slice(1)}`;
  return digits;
}

export function leadWhatsAppLink(phone: string, message?: string): string {
  const base = `https://wa.me/${toWhatsAppNumber(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
