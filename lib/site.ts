/**
 * ===== הגדרות יצירת קשר =====
 * עדכנו כאן את מספרי הטלפון / הוואטסאפ / המייל — והם יתעדכנו בכל הדף.
 *
 * חשוב: מספר הוואטסאפ חייב להיות בפורמט בינלאומי ללא + וללא 0 בהתחלה.
 * דוגמה: 050-123-4567  ->  972501234567
 */
export const contact = {
  companyName: "China Israel Group",
  product: "Cash On Cloud",

  // TODO: החליפו במספרים האמיתיים שלכם 👇
  phoneDisplay: "03-000-0000",
  phoneDial: "+97230000000",
  whatsapp: "972500000000",

  email: "TAL@chinaisrael.com",
};

/** בונה קישור wa.me עם הודעה מוכנה מראש */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** הודעת ברירת המחדל שתיפתח כשלוחצים על כפתורי הוואטסאפ */
export const defaultWhatsappMessage =
  `היי, הגעתי דרך דף הנחיתה של ${contact.product} ` +
  `ואשמח לקבל הדגמה ופרטים על המערכת לניהול מזומן.`;
