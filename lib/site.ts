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

  phoneDisplay: "058-555-3395",
  phoneDial: "+972585553395",
  whatsapp: "972537000977",

  email: "sales@chinaisrael.com",

  address: "החיל 49, רעננה, ישראל",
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
