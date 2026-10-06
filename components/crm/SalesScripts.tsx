"use client";

import { useMemo, useState } from "react";
import { Copy, Check, MessageCircle, ChevronDown } from "lucide-react";
import { leadWhatsAppLink } from "@/lib/crm/phone";
import { useT } from "@/lib/crm/LangContext";

/**
 * פאנל הודעות מכירה מוכנות בתוך כרטיס הליד. הסט נבחר לפי sourceSlug של הליד —
 * לידי מסכי פרסום/Cash On Cloud מקבלים תסריטים בעברית (buildCategories),
 * ולידי POS London (B2B, בריטניה) מקבלים תסריטים באנגלית (buildPosLondonCategories).
 * השם הפרטי של הליד מוכנס אוטומטית לכל הודעה, וכל הודעה מקבלת
 * כפתור "העתק" וכפתור "שלח בוואטסאפ" (נפתח עם הטלפון של הליד).
 *
 * הערה: גוף ההודעות (build) של מסכי הפרסום נשאר בעברית תמיד — אלו הודעות
 * שנשלחות ללידים ישראלים בוואטסאפ. תוויות ה-UI (כותרות/תוויות/כפתורים)
 * תמיד מתורגמות לפי שפת הממשק, בנפרד מתוכן ההודעה עצמו.
 */

type L = { he: string; en: string };
type Msg = { id: string; label: L; when?: L; build: (name: string) => string };
type Category = { title: L; emoji: string; messages: Msg[] };

function buildCategories(): Category[] {
  return [
    {
      title: { he: "1 · פנייה ראשונה (אבחון לפני מחיר)", en: "1 · First contact (diagnose before price)" },
      emoji: "👋",
      messages: [
        {
          id: "open-a",
          label: { he: "פתיחה — לפני שיחה", en: "Opener — before a call" },
          when: { he: "שלח מיד כשנכנס הליד", en: "Send as soon as the lead comes in" },
          build: (name) =>
            `היי ${name}, כאן טל מ-China Israel 🙂 קיבלתי את הפרטים שהשארת לגבי מסך פרסום לעסק.\n\nאני רוצה להבין את המיקום והמטרה ולהמליץ לך על הדגם המתאים — במקום לשלוח קטלוג כללי. אתקשר אליך בדקות הקרובות 📞`,
        },
        {
          id: "open-short",
          label: { he: "פתיחה קצרה (ליד חם)", en: "Short opener (hot lead)" },
          build: (name) =>
            `היי ${name}, טל מ-China Israel. השארת פרטים לגבי מסך פרסום 🙂\nכדי לדייק לך הצעה: איפה המסך יוצב, מה תרצה להציג, והאם צריך מגע?`,
        },
        {
          id: "diagnose",
          label: { he: "שאלות אבחון (לשיחה/וואטסאפ)", en: "Diagnostic questions (call/WhatsApp)" },
          when: { he: "המטרה: להבין את העסק לפני שממליצים", en: "Goal: understand the business before recommending" },
          build: (name) =>
            `יופי ${name} 🙂 כמה שאלות קצרות ואתאים לך בול:\n\n1. איזה עסק יש לך ומה אתם בעיקר מוכרים?\n2. איפה חשבת להציב את המסך — כניסה / חלון ראווה / ליד הקופה / קיר / בחוץ?\n3. מה תרצה להציג — מבצעים / מוצרים / תפריט / סרטונים?\n4. הלקוחות עוברים ליד המסך או עומדים מולו?\n5. מגע וניווט, או תצוגה בלבד?`,
        },
      ],
    },
    {
      title: { he: "2 · סיכום צורך + המלצה", en: "2 · Summary of need + recommendation" },
      emoji: "🎯",
      messages: [
        {
          id: "summary",
          label: { he: "סיכום הצורך (חזרה על מה שאמר)", en: "Summary of need (echo back)" },
          when: { he: "אחרי האבחון — מחכים לאישור 'נכון'", en: "After diagnosis — wait for a 'yes, correct'" },
          build: (name) =>
            `אז אם הבנתי נכון ${name} — אתה רוצה [מטרה], המסך יהיה ב-[מיקום], רוב הלקוחות [התנהגות/מרחק], וחשוב לך [יתרון מרכזי]. נכון?`,
        },
        {
          id: "recommend",
          label: { he: "ההמלצה (דגם אחד + סיבה)", en: "The recommendation (one model + reason)" },
          when: { he: "ממליצים על 1 ונותנים חלופה אחת — לא 6 מוצרים", en: "Recommend 1, offer one alternative — not 6 products" },
          build: (name) =>
            `לפי מה שתיארת ${name}, אני ממליץ על [סוג המסך] בגודל [גודל], ולא על [חלופה], כי [סיבה שקשורה לעסק שלך].\n\nהוא ייתן לך [תוצאה עסקית], ואת התוכן אפשר לעדכן ולתזמן מרחוק — בלי להגיע למסך ובלי להחליף פוסטרים ידנית 🙌`,
        },
        {
          id: "visualize",
          label: { he: "המחשה שמוכרת", en: "A vivid picture that sells" },
          build: (name) =>
            `תחשוב על זה ${name}: בבוקר תציג [מבצע בוקר], בשעות העומס יתחלף אוטומטית ל-[מסר], ובערב תקדם [מוצר נוסף]. יש כמה סניפים? מעדכן את כולם ממקום אחד.\n\nבמקום פוסטר קבוע שהלקוח כבר לא שם לב אליו — תוכן מתחלף בדיוק בנקודה שבה הוא מחליט אם לקנות 👀`,
        },
      ],
    },
    {
      title: { he: "3 · הצגת מחיר (2 אפשרויות)", en: "3 · Presenting price (2 options)" },
      emoji: "💰",
      messages: [
        {
          id: "price-check",
          label: { he: "בדיקת התאמה לפני מחיר", en: "Fit check before price" },
          when: { he: "לפני שנוקבים מחיר", en: "Before quoting a number" },
          build: (name) =>
            `עד כאן ${name}, זה נשמע כמו מה שחיפשת? 🙂\nושאלה חשובה — חשוב לך יותר לשמור על תקציב התחלתי נמוך, או לקבל נוכחות יותר גדולה ומרשימה?`,
        },
        {
          id: "price-two",
          label: { he: "הצגת מחיר — חסכונית + מומלצת", en: "Present price — budget + recommended" },
          when: { he: "אחרי המחיר — שותקים. לא מתנצלים, לא מנחים לבד", en: "After the price — stay silent. No apology, no talking yourself down" },
          build: (name) =>
            `לפי הצורך שלך ${name}, יש שתי אפשרויות הגיוניות:\n\n💡 החסכונית — [דגם וגודל] ב-[מחיר]$ לפני מע"מ.\n⭐ המומלצת — [דגם וגודל] ב-[מחיר]$ לפני מע"מ, כי [הצדקה].\n\nהתשלום בשקלים לפי השער היציג ביום ההזמנה. הובלה/התקנה/התאמות תוכן מתומחרים בנפרד.`,
        },
        {
          id: "price-wa",
          label: { he: '"תשלח מחיר בוואטסאפ"', en: '"Just send the price on WhatsApp"' },
          when: { he: "לא שולחים מחיר בלי אבחון קצר", en: "Don't send a price without a short diagnosis" },
          build: (name) =>
            `בשמחה ${name} 🙂 רק שלא אשלח מספר שלא רלוונטי — המסך יהיה בפנים או בחוץ, באיזה מיקום ובאיזה גודל בערך?\nבשלוש תשובות אני שולח לך את האפשרות המדויקת 👌`,
        },
      ],
    },
    {
      title: { he: "4 · סגירה", en: "4 · Closing" },
      emoji: "🤝",
      messages: [
        {
          id: "close-choice",
          label: { he: "סגירת בחירה (2 אפשרויות)", en: "Choice close (2 options)" },
          build: (name) =>
            `מבין שתי האפשרויות ${name} — מה מתאים לך יותר: [43״ חסכוני] או [55״ נוכחות חזקה יותר]?`,
        },
        {
          id: "close-next",
          label: { he: "סגירת הצעד הבא (צילום+מידות)", en: "Next-step close (photo + measurements)" },
          when: { he: "כל שיחה מסתיימת בפעולה", en: "Every conversation ends in an action" },
          build: (name) =>
            `מעולה ${name} 🙂 כדי שאכין לך הצעה מדויקת ואבדוק מלאי — שלח לי עכשיו בוואטסאפ צילום של המקום, מידות משוערות ופרטי העסק. אני בודק התאמה ומכין הצעה, בלי לנחש.`,
        },
        {
          id: "close-order",
          label: { he: "סגירת הזמנה", en: "Order close" },
          build: (name) =>
            `עברנו על הדגם, הגודל, המחיר ומה כלול ${name}. אם הכול ברור ומתאים — אפשר לאשר היום את ההזמנה ולהתקדם לבדיקת מלאי ואספקה.\nנרשום על שם העסק או על שמך הפרטי?`,
        },
        {
          id: "close-hesitant",
          label: { he: "סגירה לליד מתלבט", en: "Close for a hesitant lead" },
          build: (name) =>
            `אני לא רוצה ללחוץ עליך ${name} לבחור משהו שלא מתאים 🙂 מצד שני, גם לא רוצה שהשיחה תישאר באוויר.\nמה מונע ממך כרגע להתקדם — מחיר, התאמה או תזמון?`,
        },
      ],
    },
    {
      title: { he: "5 · מעקב (וואטסאפ)", en: "5 · Follow-up (WhatsApp)" },
      emoji: "🔁",
      messages: [
        {
          id: "fu-noanswer",
          label: { he: "לא ענה לשיחה", en: "Didn't answer the call" },
          build: (name) =>
            `היי ${name}, כאן טל מ-China Israel. ניסיתי לתפוס אותך בעקבות הפרטים שהשארת לגבי מסך פרסום.\nאשמח להתאים לך פתרון לפי סוג העסק והמיקום. נוח שאחזור היום ב-[שעה א'] או ב-[שעה ב']?`,
        },
        {
          id: "fu-aftercall",
          label: { he: "אחרי שיחה טובה", en: "After a good call" },
          build: (name) =>
            `היי ${name}, תודה על השיחה 🙂 לפי מה שתיארת, ההמלצה שלי היא [דגם וגודל] עבור [מיקום/מטרה], כי [סיבה].\nהמחיר [מחיר]$ לפני מע"מ, בכפוף למלאי ולשער היציג. כדי להשלים הצעה מדויקת — שלח לי צילום של המקום ומידות משוערות.`,
        },
        {
          id: "fu-afterquote",
          label: { he: "אחרי שליחת הצעה", en: "After sending a quote" },
          build: (name) =>
            `היי ${name}, רציתי לוודא שההצעה הגיעה ושהכול ברור 🙂\nמבחינת ההתאמה לעסק — יש משהו שמונע מאיתנו להתקדם: הדגם, המחיר או מועד האספקה?`,
        },
        {
          id: "fu-last",
          label: { he: "מעקב אחרון (בלי להישמע נואש)", en: "Final follow-up (without sounding desperate)" },
          when: { he: "משאיר דלת פתוחה", en: "Leaves the door open" },
          build: (name) =>
            `היי ${name}, אני סוגר את המעקב על הבקשה שלך ולא רוצה להציק 🙏 לפני כן — רק לבדוק אם המסך עדיין רלוונטי.\nאם כן, אעזור לך להשלים את הבחירה; אם לא כרגע, נקבע מועד מתאים להמשך.`,
        },
      ],
    },
    {
      title: { he: "7 · בדיקת רלוונטיות (לניפוי לידים)", en: "7 · Relevance check (lead cleanup)" },
      emoji: "🔍",
      messages: [
        {
          id: "rel-loop",
          label: { he: "סגירת לולאה מנומסת (מומלץ)", en: "Polite loop-close (recommended)" },
          when: { he: "לליד ישן/שקט — מזמין תשובה, לא נשמע כמו ויתור", en: "For an old/quiet lead — invites a reply, doesn't sound like giving up" },
          build: (name) =>
            `היי ${name} 🙂 כאן טל מ-China Israel.\nפנית אלינו בעבר לגבי מסך פרסום לעסק, ואני עושה סדר בפניות הפתוחות.\n\nרק כדי לדעת איך להתקדם — הנושא עדיין רלוונטי עבורך?\nאם כן, אשמח להתאים לך את המסך הנכון ולשלוח מחיר. אם לא הזמן — תגיד לי ואשאיר אותך בשקט 🙏`,
        },
        {
          id: "rel-value",
          label: { he: "עם ערך (מזכיר למה כדאי)", en: "With value (reminds why it's worth it)" },
          build: (name) =>
            `היי ${name} 🙂 כאן טל מ-China Israel, בהמשך לפנייה שלך על מסך פרסום.\nיש לנו עכשיו דגמים שמתאימים בדיוק לעסקים כמו שלך, וקל מאוד להתקין ולנהל מרחוק.\n\nשאלה קצרה: זה עדיין על הפרק אצלך, או שכרגע פחות רלוונטי?\nמה שתענה — אדע איך לעזור לך הכי טוב 👌`,
        },
        {
          id: "rel-short",
          label: { he: "קצרה וישירה (ליד קר)", en: "Short and direct (cold lead)" },
          build: (name) =>
            `היי ${name}, טל מ-China Israel 🙂 פנית לגבי מסך פרסום —\nעדיין רלוונטי, או שנסגור את הפנייה? (תשובה של מילה אחת מספיקה 🙂)`,
        },
      ],
    },
    {
      title: { he: "6 · טיפול בהתנגדויות", en: "6 · Handling objections" },
      emoji: "💬",
      messages: [
        {
          id: "obj-expensive",
          label: { he: '"יקר לי"', en: '"It\'s expensive for me"' },
          build: () =>
            `מבין אותך 🙂 כשאתה אומר יקר — אתה משווה למסך אחר שקיבלת עליו הצעה, או שהסכום גבוה מהתקציב שתכננת?\n\n(אם תקציב:) בוא לא נוותר על המטרה. אפשר גודל קטן יותר או ללא מגע — ועדיין ניהול תוכן מרחוק ונראות מקצועית. מה התקציב שנוח לך?`,
        },
        {
          id: "obj-tv",
          label: { he: '"אני יכול לקנות טלוויזיה בזול"', en: '"I can buy a cheap TV"' },
          build: () =>
            `נכון, טלוויזיה ביתית תהיה זולה יותר, ואם המטרה רק להפעיל סרטון מדי פעם — היא תספיק.\nכאן מדובר בפתרון מסחרי לעבודה אינטנסיבית, בעיצוב לנקודת מכירה, עם Android/Windows, מגע לפי צורך וניהול תוכן מרחוק. השאלה אם אתה צריך טלוויזיה, או כלי פרסום שעובד כחלק מהעסק.`,
        },
        {
          id: "obj-cheaper",
          label: { he: '"ראיתי אצל מישהו זול יותר"', en: '"I saw it cheaper elsewhere"' },
          build: () =>
            `לגמרי יכול להיות 🙂 כדי להשוות נכון — בוא נבדוק אם ההצעה כוללת אותו גודל, בהירות, מערכת הפעלה, מגע, התאמה מסחרית, תוכנת ניהול, אחריות ושירות בישראל.\nתשלח לי אותה ואעשה איתך השוואה עניינית — ואגיד לך גם אם היא באמת משתלמת יותר.`,
        },
        {
          id: "obj-think",
          label: { he: '"אני צריך לחשוב"', en: '"I need to think about it"' },
          build: () =>
            `בטח 🙂 על איזה חלק אתה בעיקר רוצה לחשוב — ההתאמה של הדגם, המחיר או העיתוי?\n\n(אחרי תשובה:) מה המידע שחסר לך כדי לקבל החלטה בביטחון?`,
        },
        {
          id: "obj-partner",
          label: { he: '"צריך לדבר עם השותף/מנהל"', en: '"I need to talk to my partner/manager"' },
          build: () =>
            `מצוין 🙂 מה לדעתך הדבר הראשון שהוא ירצה לדעת? אכין לך סיכום קצר עם תמונה, מחיר והסיבה שבחרנו בדגם הזה.\nאם נוח — אפשר גם שיחה קצרה של שלושתנו ולחסוך העברת מידע הלוך ושוב.`,
        },
        {
          id: "obj-notnow",
          label: { he: '"לא עכשיו"', en: '"Not right now"' },
          build: () =>
            `מובן 🙂 זה בגלל התקציב כרגע, עומס בעסק, או שהפרויקט מתוכנן למועד מאוחר יותר?\n\n(אחרי תשובה:) בוא נקבע כבר עכשיו מועד מדויק לחזור לזה — מתאים יותר [תאריך א'] או [תאריך ב']?`,
        },
        {
          id: "obj-justprice",
          label: { he: '"רק רציתי לדעת כמה עולה"', en: '"I just wanted to know the price"' },
          build: () =>
            `ברור 🙂 המחיר משתנה לפי סוג, גודל ומגע. כדי לתת לך טווח שימושי ולא סתם את הכי נמוך בקטלוג — איפה המסך אמור לעמוד ומה המרחק ממנו ללקוחות?`,
        },
        {
          id: "obj-warranty",
          label: { he: '"מה אם המסך מתקלקל?"', en: '"What if the screen breaks?"' },
          build: () =>
            `המסכים מגיעים עם אחריות יצרן מלאה ל-12 חודשים ותמיכה טכנית. בהצעה נסמן בבירור מה כלול, כדי שתדע מראש למי פונים ומה מקבלים 👌`,
        },
      ],
    },
  ];
}

/**
 * תסריטי מכירה עבור POS London (B2B, ספקי תוכנה/POS בבריטניה) — לידים
 * דוברי אנגלית, אז גם תוכן ההודעה (build) נשאר באנגלית, לא רק תוויות ה-UI.
 */
function buildPosLondonCategories(): Category[] {
  return [
    {
      title: { he: "1 · פנייה ראשונה (אבחון)", en: "1 · First contact (diagnose)" },
      emoji: "👋",
      messages: [
        {
          id: "pl-open",
          label: { he: "פתיחה — לפני שיחה", en: "Opener — before a call" },
          when: { he: "שלח מיד כשנכנס הליד", en: "Send as soon as the lead comes in" },
          build: (name) =>
            `Hi ${name}, this is Tal from Getpos UK 🙂 Thanks for your interest in POS hardware for your software.\n\nCould you tell me a bit about your setup — what POS/EPOS software you run, and roughly how many terminals or locations you're supplying?`,
        },
        {
          id: "pl-diagnose",
          label: { he: "שאלות אבחון", en: "Diagnostic questions" },
          when: { he: "המטרה: להבין את הצורך לפני הצעת מחיר", en: "Goal: understand the need before quoting" },
          build: (name) =>
            `Great ${name} 🙂 A few quick questions so I can put together the right options:\n\n1. Which POS/EPOS software are you running or reselling?\n2. Roughly how many terminals/sites are we talking about?\n3. What hardware do you need — terminals, printers, scanners, cash drawers, customer displays?\n4. Is this a one-off order or an ongoing partner relationship?`,
        },
      ],
    },
    {
      title: { he: "2 · הצגת שותפות + הצעה", en: "2 · Partnership & offer" },
      emoji: "🎯",
      messages: [
        {
          id: "pl-recommend",
          label: { he: "המלצה + מודל שותפות", en: "Recommendation + partner model" },
          build: (name) =>
            `Based on what you've described ${name}, here's what I'd suggest: [hardware setup], with partner pricing for software providers like you and UK-based support.\n\nWe can also set you up with volume pricing if this becomes a recurring order for your clients.`,
        },
        {
          id: "pl-quote",
          label: { he: "בקשת פרטים להצעת מחיר", en: "Requesting details for a quote" },
          when: { he: "לפני שנוקבים מחיר — מוודאים היקף", en: "Before quoting — confirm scope" },
          build: (name) =>
            `To send you an accurate quote ${name} — can you confirm the exact hardware list and quantities you need? I'll get a formal quote over to you shortly after.`,
        },
      ],
    },
    {
      title: { he: "3 · סגירה", en: "3 · Closing" },
      emoji: "🤝",
      messages: [
        {
          id: "pl-close",
          label: { he: "סגירת שיחת המשך", en: "Closing — schedule a call" },
          build: (name) =>
            `Sounds good ${name} — I'll get a formal quote over to you today. Would a quick call [date/time] work to finalize the details and next steps?`,
        },
        {
          id: "pl-close-order",
          label: { he: "סגירת הזמנה", en: "Order close" },
          build: (name) =>
            `Great, thanks ${name}. To get the order moving — should the invoice go to your business name, and do you have a preferred delivery address for the hardware?`,
        },
      ],
    },
    {
      title: { he: "4 · מעקב", en: "4 · Follow-up" },
      emoji: "🔁",
      messages: [
        {
          id: "pl-fu-noanswer",
          label: { he: "לא ענה לשיחה", en: "Didn't answer the call" },
          build: (name) =>
            `Hi ${name}, this is Tal from Getpos UK. I tried to reach you about the POS hardware enquiry you submitted.\nHappy to put together some options based on your setup — does later today or tomorrow work for a quick call?`,
        },
        {
          id: "pl-fu-afterquote",
          label: { he: "אחרי שליחת הצעה", en: "After sending a quote" },
          build: (name) =>
            `Hi ${name}, just checking the quote came through okay and everything's clear 🙂\nIs there anything holding things up — pricing, the hardware spec, or timing?`,
        },
        {
          id: "pl-fu-last",
          label: { he: "מעקב אחרון", en: "Final follow-up" },
          when: { he: "משאיר דלת פתוחה", en: "Leaves the door open" },
          build: (name) =>
            `Hi ${name}, I don't want to keep chasing 🙏 Just checking — is the POS hardware requirement still current on your end?\nIf so, happy to pick this back up. If not, no worries at all.`,
        },
      ],
    },
    {
      title: { he: "5 · טיפול בהתנגדויות", en: "5 · Handling objections" },
      emoji: "💬",
      messages: [
        {
          id: "pl-obj-price",
          label: { he: '"המחיר גבוה מדי"', en: '"The price is too high"' },
          build: () =>
            `Understood 🙂 Can I ask — is that versus another quote you've had, or above what you'd budgeted? Happy to see if there's a leaner spec that still covers what you need.`,
        },
        {
          id: "pl-obj-elsewhere",
          label: { he: '"ראיתי מחיר זול יותר"', en: '"I found it cheaper elsewhere"' },
          build: () =>
            `That's possible 🙂 To compare properly — does that quote include the same hardware spec, warranty, and UK-based support? Happy to do a like-for-like comparison if you send it over.`,
        },
        {
          id: "pl-obj-think",
          label: { he: '"אני צריך לבדוק עם הצוות"', en: '"I need to check with my team"' },
          build: () =>
            `Of course 🙂 What information would be most useful for that conversation — the pricing, the hardware spec, or delivery timing? I can put together a short summary if that helps.`,
        },
      ],
    },
  ];
}

export default function SalesScripts({
  fullName,
  phone,
  sourceSlug,
}: {
  fullName: string;
  phone: string;
  sourceSlug: string;
}) {
  const t = useT();
  // השם הפרטי בלבד — נעים יותר בהודעה מכירתית
  const firstName = useMemo(() => (fullName || "").trim().split(/\s+/)[0] || "", [fullName]);
  const categories = useMemo(
    () => (sourceSlug === "pos-london" ? buildPosLondonCategories() : buildCategories()),
    [sourceSlug],
  );
  const [openCat, setOpenCat] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copy(id: string, text: string) {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1600);
    }
  }

  return (
    <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
      <h2 className="text-sm font-semibold text-slate-900">{t("scripts.title")}</h2>
      <p className="mt-1 text-xs text-crm-muted">{t("scripts.subtitle")}</p>

      <div className="mt-4 space-y-2">
        {categories.map((cat, i) => {
          const open = openCat === i;
          return (
            <div key={cat.title.he} className="overflow-hidden rounded-xl border border-crm-border">
              <button
                type="button"
                onClick={() => setOpenCat(open ? -1 : i)}
                aria-expanded={open}
                className="flex min-h-[44px] w-full items-center justify-between gap-2 bg-crm-bg px-4 text-start text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                <span className="flex items-center gap-2">
                  <span aria-hidden="true">{cat.emoji}</span>
                  {t.pick(cat.title)}
                </span>
                <ChevronDown
                  className={`h-4 w-4 flex-none text-crm-muted transition-transform ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open && (
                <div className="divide-y divide-crm-border">
                  {cat.messages.map((m) => {
                    const text = m.build(firstName || (sourceSlug === "pos-london" ? "there" : "שלום"));
                    const copied = copiedId === m.id;
                    return (
                      <div key={m.id} className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-bold text-slate-700">{t.pick(m.label)}</div>
                          {m.when && <div className="text-[11px] text-crm-muted">{t.pick(m.when)}</div>}
                        </div>
                        <p
                          className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700"
                          dir={sourceSlug === "pos-london" ? "ltr" : "rtl"}
                        >
                          {text}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => copy(m.id, text)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-crm-border bg-crm-surface px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crm-accent focus-visible:ring-offset-2"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                                {t("scripts.copied")}
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                {t("scripts.copy")}
                              </>
                            )}
                          </button>
                          <a
                            href={leadWhatsAppLink(phone, text)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-500 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            {t("scripts.sendWa")}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
