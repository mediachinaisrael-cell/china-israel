/**
 * i18n ל-CRM: עברית (ברירת מחדל) + אנגלית. השפה נשמרת ב-cookie crm_lang
 * וחלה על כל ה-CRM (הכיוון RTL/LTR מתחלף בהתאם). דפי הנחיתה נשארים תמיד עברית.
 *
 * שימוש: בשרת — getLang() + t(lang, "key"); בקליינט — useLang() דרך ה-context.
 */

export type Lang = "he" | "en";
export const LANG_COOKIE = "crm_lang";
export const DEFAULT_LANG: Lang = "he";

export function isLang(v: unknown): v is Lang {
  return v === "he" || v === "en";
}

export function dirFor(lang: Lang): "rtl" | "ltr" {
  return lang === "he" ? "rtl" : "ltr";
}

/** מילון התרגומים. מפתח → { he, en }. חסר תרגום → נופל לעברית. */
export const MESSAGES: Record<string, { he: string; en: string }> = {
  // ---- ניווט / כללי ----
  "nav.crm": { he: "CRM · China Israel Group", en: "CRM · China Israel Group" },
  "nav.board": { he: "לוח מכירות", en: "Sales Board" },
  "nav.addLead": { he: "הוספת ליד", en: "Add Lead" },
  "nav.content": { he: "עריכת תוכן הדף", en: "Edit Page Content" },
  "nav.users": { he: "ניהול משתמשים", en: "Manage Users" },
  "nav.hello": { he: "שלום", en: "Hello" },
  "nav.logout": { he: "התנתקות", en: "Log out" },
  "view.table": { he: "טבלה", en: "Table" },
  "view.board": { he: "לוח", en: "Board" },
  "back.default": { he: "חזרה", en: "Back" },
  "nav.landingPages": { he: "דפי הנחיתה", en: "Landing pages" },
  "common.back": { he: "חזרה לכל הלידים", en: "Back to all leads" },
  "common.save": { he: "שמור", en: "Save" },
  "common.saving": { he: "שומר…", en: "Saving…" },
  "common.saved": { he: "נשמר", en: "Saved" },
  "common.cancel": { he: "ביטול", en: "Cancel" },
  "common.delete": { he: "מחיקה", en: "Delete" },
  "common.error": { he: "שגיאה — נסה שוב", en: "Error — try again" },
  "common.allCampaigns": { he: "כל הקמפיינים", en: "All campaigns" },
  "common.allSources": { he: "כל המקורות", en: "All sources" },
  "common.allLeads": { he: "כל הלידים", en: "All leads" },

  // ---- דשבורד ----
  "dash.title": { he: "כל הלידים", en: "All Leads" },
  "dash.subtitle": {
    he: "מעקב אחר כל הלידים שנכנסו מדפי הנחיתה, בקמפיינים ובמודעות.",
    en: "Track every lead that came in from landing pages, campaigns and ads.",
  },
  "dash.exportCsv": { he: "הורדה לקובץ CSV", en: "Download CSV" },
  "dash.pipeline": { he: "צנרת מכירות", en: "Sales Pipeline" },
  "dash.pipeline.open": { he: "בצנרת (פתוח)", en: "In pipeline (open)" },
  "dash.pipeline.weighted": { he: "צפי משוקלל", en: "Weighted forecast" },
  "dash.pipeline.won": { he: "נסגר החודש", en: "Won this month" },
  "dash.pipeline.deals": { he: "עסקאות", en: "deals" },
  "dash.pipeline.activeDeals": { he: "עסקאות פעילות", en: "active deals" },
  "dash.pipeline.byProb": { he: "לפי סיכוי הסגירה", en: "by close probability" },
  "dash.pipeline.empty": {
    he: 'עדיין לא הוזנו שוויי עסקאות. פתחו ליד וקבעו לו "שווי עסקה" + "סיכוי סגירה" כדי לראות כאן את הצנרת.',
    en: 'No deal values yet. Open a lead and set its "Deal value" + "Close probability" to see the pipeline here.',
  },

  // ---- סטטוסים ----
  "status.new": { he: "חדש", en: "New" },
  "status.in_progress": { he: "בטיפול", en: "In progress" },
  "status.waiting": { he: "בהמתנה", en: "Waiting" },
  "status.needs_followup": { he: "צריך לחזור אליו", en: "Needs follow-up" },
  "status.closed_won": { he: "נסגר בהצלחה", en: "Closed won" },
  "status.not_relevant": { he: "לא רלוונטי", en: "Not relevant" },

  // ---- לוח מכירות ----
  "board.title": { he: "לוח מכירות", en: "Sales Board" },
  "board.subtitle": {
    he: "לידים פעילים · מסודרים לפי דחיפות · מסונכרן חי עם ה-CRM",
    en: "active leads · sorted by urgency · live-synced with the CRM",
  },
  "board.bucket.overdue": { he: "עבר זמן — דחוף", en: "Overdue — urgent" },
  "board.bucket.today": { he: "לטיפול היום", en: "For today" },
  "board.bucket.stale": { he: "תקוע — כדאי לחזור", en: "Stuck — reach out" },
  "board.bucket.soon": { he: "בהמשך", en: "Later" },
  "board.nextStep": { he: "🎯 לסגירה:", en: "🎯 To close:" },
  "board.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "board.call": { he: "חיוג", en: "Call" },
  "board.prefersWa": { he: "מעדיף וואטסאפ", en: "prefers WhatsApp" },

  // ---- כרטיס ליד ----
  "lead.enteredOn": { he: "נכנס בתאריך", en: "Entered on" },
  "lead.call": { he: "התקשרות", en: "Call" },
  "lead.status": { he: "סטטוס הליד", en: "Lead status" },
  "lead.contact": { he: "פרטי התקשרות", en: "Contact details" },
  "lead.source": { he: "מקור הליד", en: "Lead source" },
  "lead.assignee": { he: "איש צוות מטפל", en: "Assigned to" },
  "lead.reminder": { he: "תזכורת לחזרה", en: "Follow-up reminder" },
  "lead.deal": { he: "עסקה", en: "Deal" },
  "lead.dealValue": { he: "שווי עסקה משוער ($)", en: "Estimated deal value ($)" },
  "lead.dealProb": { he: "סיכוי סגירה", en: "Close probability" },
  "lead.probLow": { he: "נמוך", en: "Low" },
  "lead.probMed": { he: "בינוני", en: "Medium" },
  "lead.probHigh": { he: "גבוה", en: "High" },
  "lead.formNote": { he: "הערה מהטופס", en: "Note from the form" },
  "lead.internalNotes": { he: "הערות פנימיות", en: "Internal notes" },

  // ---- ניהול משתמשים ----
  "users.title": { he: "ניהול משתמשים", en: "Manage Users" },
  "users.name": { he: "שם", en: "Name" },
  "users.username": { he: "שם משתמש", en: "Username" },
  "users.role": { he: "תפקיד", en: "Role" },
  "users.access": { he: "גישה לקמפיינים", en: "Campaign access" },
  "users.actions": { he: "פעולות", en: "Actions" },
  "users.admin": { he: "מנהל/ת", en: "Admin" },
  "users.regular": { he: "משתמש/ת רגיל/ה", en: "Regular user" },
  "users.resetPw": { he: "איפוס סיסמה", en: "Reset password" },
  "users.allCampaignsAdmin": { he: "כל הקמפיינים (מנהל)", en: "All campaigns (admin)" },
  "assignee.unassigned": { he: "לא הוקצה מטפל", en: "No owner assigned" },
  "users.allCampaigns": { he: "כל הקמפיינים", en: "All campaigns" },
  "users.addUser": { he: "הוספת משתמש", en: "Add user" },
  "users.addUserHeading": { he: "הוספת משתמש חדש", en: "Add a new user" },
  "users.fullName": { he: "שם מלא", en: "Full name" },
  "users.tempPassword": { he: "סיסמה זמנית", en: "Temporary password" },
  "users.allFieldsRequired": { he: "כל השדות חובה", en: "All fields are required" },
  "users.createError": { he: "שגיאה בעת יצירת משתמש", en: "Error creating user" },
  "users.confirmDelete": { he: "בטוח שברצונך למחוק משתמש זה?", en: "Are you sure you want to delete this user?" },
  "users.deleteError": { he: "שגיאה בעת מחיקת משתמש", en: "Error deleting user" },
  "users.pwResetOk": { he: "סיסמה אופסה בהצלחה", en: "Password reset successfully" },
  "users.pwResetError": { he: "שגיאה בעת איפוס סיסמה", en: "Error resetting password" },
  "users.delete": { he: "מחיקה", en: "Delete" },
  "users.resetPrompt": { he: "הזן סיסמה חדשה לאיש הצוות הזה:", en: "Enter a new password for this team member:" },
  "users.newPassword": { he: "סיסמה חדשה", en: "New password" },
  "users.updating": { he: "מעדכן…", en: "Updating…" },
  "users.updatePw": { he: "עדכון סיסמה", en: "Update password" },
  "users.cancel": { he: "ביטול", en: "Cancel" },
  "users.creating": { he: "יוצר…", en: "Creating…" },
  "users.addUserBtn": { he: "הוספת משתמש", en: "Add user" },

  // ---- טבלת לידים (LeadsTable) ----
  "leadsTable.empty": {
    he: "לא נמצאו לידים בהתאם לסינון הנוכחי.",
    en: "No leads match the current filter.",
  },
  "leadsTable.selected": { he: "לידים נבחרו", en: "leads selected" },
  "leadsTable.applyStatus": { he: "החל שינוי סטטוס", en: "Apply status change" },
  "leadsTable.updating": { he: "מעדכן…", en: "Updating…" },
  "leadsTable.clearSelection": { he: "ביטול בחירה", en: "Clear selection" },
  "leadsTable.deleting": { he: "מוחק…", en: "Deleting…" },
  "leadsTable.delete": { he: "מחק", en: "Delete" },
  "leadsTable.bulkStatusFailed": {
    he: "עדכון הסטטוס לא הצליח. נסו שוב.",
    en: "Status update failed. Please try again.",
  },
  "leadsTable.deleteConfirm": {
    // {count} מוחלף במספר הלידים בזמן ריצה
    he: "למחוק {count} לידים לצמיתות? פעולה זו אינה ניתנת לשחזור.",
    en: "Delete {count} leads permanently? This action cannot be undone.",
  },
  "leadsTable.deleteFailed": {
    he: "מחיקת הלידים לא הצליחה. נסו שוב.",
    en: "Deleting the leads failed. Please try again.",
  },
  "leadsTable.selectLead": { he: "בחירת", en: "Select" },
  "leadsTable.selectAll": { he: "בחירת כל הלידים", en: "Select all leads" },
  "leadsTable.stale": { he: "לא טופל מעל 3 ימים", en: "Untouched for over 3 days" },
  "leadsTable.noAssignee": { he: "אין מטפל", en: "Unassigned" },
  "leadsTable.entered": { he: "נכנס", en: "Entered" },
  "leadsTable.call": { he: "חיוג", en: "Call" },
  "leadsTable.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "leadsTable.col.name": { he: "שם מלא", en: "Full name" },
  "leadsTable.col.phone": { he: "טלפון", en: "Phone" },
  "leadsTable.col.source": { he: "מקור", en: "Source" },
  "leadsTable.col.created": { he: "תאריך כניסה", en: "Entry date" },
  "leadsTable.col.updated": { he: "עדכון אחרון", en: "Last update" },
  "leadsTable.col.assignee": { he: "מטפל", en: "Assignee" },
  "leadsTable.col.status": { he: "סטטוס", en: "Status" },
  "leadsTable.col.actions": { he: "פעולות", en: "Actions" },
  "leadsTable.callAria": { he: "חיוג ל-", en: "Call " },
  "leadsTable.whatsappAria": { he: "WhatsApp ל-", en: "WhatsApp " },
  "leadsTable.waGreeting": {
    // {name} מוחלף בשם הליד בזמן ריצה
    he: "היי {name}, כאן טל מ-China Israel בקשר לפנייה שלך.",
    en: "Hi {name}, this is Tal from China Israel regarding your inquiry.",
  },

  // ---- עורך עסקה (DealEditor) ----
  "dealEditor.valueLabel": { he: "שווי עסקה משוער ($)", en: "Estimated deal value ($)" },
  "dealEditor.valuePlaceholder": { he: "לדוגמה: 1500", en: "e.g. 1500" },
  "dealEditor.probLabel": { he: "סיכוי סגירה", en: "Close probability" },
  "dealEditor.probLow": { he: "נמוך", en: "Low" },
  "dealEditor.probMed": { he: "בינוני", en: "Medium" },
  "dealEditor.probHigh": { he: "גבוה", en: "High" },
  "dealEditor.saving": { he: "שומר…", en: "Saving…" },
  "dealEditor.saveValue": { he: "שמור שווי", en: "Save value" },
  "dealEditor.saved": { he: "נשמר", en: "Saved" },
  "dealEditor.error": { he: "שגיאה — נסה שוב", en: "Error — try again" },

  // ---- ווידג'ט צנרת (PipelineSummaryWidget) ----
  "pipeline.title": { he: "צנרת מכירות", en: "Sales Pipeline" },
  "pipeline.empty": {
    he: 'עדיין לא הוזנו שוויי עסקאות. פתחו ליד וקבעו לו "שווי עסקה" + "סיכוי סגירה" כדי לראות כאן את הצנרת.',
    en: 'No deal values yet. Open a lead and set its "Deal value" + "Close probability" to see the pipeline here.',
  },
  "pipeline.open": { he: "בצנרת (פתוח)", en: "In pipeline (open)" },
  "pipeline.activeDeals": { he: "עסקאות פעילות", en: "active deals" },
  "pipeline.weighted": { he: "צפי משוקלל", en: "Weighted forecast" },
  "pipeline.byProb": { he: "לפי סיכוי הסגירה", en: "by close probability" },
  "pipeline.won": { he: "נסגר החודש", en: "Won this month" },
  "pipeline.deals": { he: "עסקאות", en: "deals" },
  "history.title": { he: "היסטוריית סטטוסים", en: "Status history" },
  "contentPage.title": { he: "עריכת תוכן — דף Cash On Cloud", en: "Edit content — Cash On Cloud page" },
  "contentPage.subtitle": { he: "שינויים כאן משפיעים על הדף החי מיד לאחר השמירה, בלי צורך בפריסה חדשה. שדה שלא נערך ימשיך להציג את ברירת המחדל.", en: "Changes here affect the live page immediately after saving, with no new deployment needed. A field you don’t edit keeps showing its default." },
  "board.empty": { he: "אין לידים פעילים לטיפול. כל הכבוד! 🎉", en: "No active leads to handle. Great job! 🎉" },
  "board.stage.new": { he: "ליד חדש", en: "New lead" },
  "board.stage.reaching": { he: "יצירת קשר", en: "Reaching out" },
  "board.stage.engaged": { he: "בשיחה", en: "In conversation" },
  "board.stage.quoted": { he: "נשלחה הצעה", en: "Quote sent" },
  "board.stage.closing": { he: "לקראת סגירה", en: "Nearing close" },
  "board.why.dueReminder": { he: "תזכורת שהגיע זמנה ({date})", en: "Reminder due ({date})" },
  "board.why.futureReminder": { he: "תזכורת ל-{date}", en: "Reminder for {date}" },
  "board.why.activeWork": { he: "בטיפול פעיל", en: "Actively in progress" },
  "board.why.markedFollowup": { he: "מסומן למעקב", en: "Marked for follow-up" },
  "board.why.waitingDays": { he: "ממתין {n} ימים ללא מענה", en: "Waiting {n} days with no reply" },
  "board.why.waitingReply": { he: "ממתין לתגובה", en: "Waiting for a reply" },
  "board.why.newUntouched": { he: "ליד חדש שטרם טופל", en: "New lead, not yet handled" },
  "board.step.new": { he: "פנייה ראשונה: התקשר והצג את עצמך. אל תשלח מחיר — קודם אבחון: איזה עסק, איפה המסך יוצב, ומה יציג.", en: "First contact: call and introduce yourself. Don’t send a price — diagnose first: what business, where the screen goes, and what it will show." },
  "board.step.reaching": { he: "ניסיון {n}: התקשר; אם אין מענה שלח וואטסאפ ‘לא ענה’ + שתי שעות לבחירה לחזרה.", en: "Attempt {n}: call; if no answer, send the ‘no answer’ WhatsApp + two time slots to choose from for a callback." },
  "board.step.engaged": { he: "סכם את הצורך שלו (‘אז אם הבנתי נכון...’) → המלץ על דגם אחד + חלופה, ושלח מחירון. סמן ‘נשלחה הצעה’.", en: "Summarize their need (‘so if I understood correctly…’) → recommend one model + an alternative, and send the price list. Mark ‘Quote sent’." },
  "board.step.quotedObjection": { he: "טפל בהתנגדות (ראה פאנל ההודעות בכרטיס), ואז הצג 2 אפשרויות: חסכונית + מומלצת. תאם שיחת סגירה.", en: "Handle the objection (see the messages panel on the card), then present 2 options: budget + recommended. Schedule a closing call." },
  "board.step.quoted": { he: "הצג 2 אפשרויות מחיר (חסכונית + מומלצת), שתוק אחרי המחיר, ובקש צילום + מידות של המקום כדי להתקדם.", en: "Present 2 price options (budget + recommended), go silent after the price, and ask for a photo + measurements of the location to move forward." },
  "board.step.closing": { he: "סגור: אשר דגם/גודל/מחיר, שאל ‘על שם העסק או הפרטי?’, שלח פרטי תשלום, וסמן ‘נסגר בהצלחה’.", en: "Close: confirm model/size/price, ask ‘under the business name or personal?’, send payment details, and mark ‘Closed won’." },
  "login.title": { he: "כניסה ל-CRM", en: "Sign in to the CRM" },
  "login.subtitle": { he: "מערכת ניהול לידים — China Israel Group", en: "Lead management system — China Israel Group" },
  "login.username": { he: "שם משתמש", en: "Username" },
  "login.password": { he: "סיסמה", en: "Password" },
  "login.error": { he: "שם משתמש או סיסמה שגויים", en: "Incorrect username or password" },
  "login.loading": { he: "מתחבר…", en: "Signing in…" },
  "login.submit": { he: "כניסה", en: "Sign in" },
  "followup.notePh": { he: "על מה לחזור? (לא חובה)", en: "What to follow up about? (optional)" },
  "followup.updateFailed": { he: "העדכון נכשל. נסו שוב.", en: "Update failed. Try again." },
  "boardCard.prefersWa": { he: "מעדיף וואטסאפ", en: "Prefers WhatsApp" },
  "boardCard.toClose": { he: "לסגירה:", en: "To close:" },
  "boardCard.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "boardCard.call": { he: "חיוג", en: "Call" },
  "kanban.moveFailed": { he: "שינוי הסטטוס נכשל. נסו שוב.", en: "Changing the status failed. Try again." },
  "kanban.noLeads": { he: "אין לידים", en: "No leads" },
  "kanban.staleTitle": { he: "לא טופל מעל 3 ימים", en: "Untouched for over 3 days" },
  "bulk.button": { he: "בדיקת רלוונטיות לכולם", en: "Relevance check for all" },
  "bulk.title": { he: "בדיקת רלוונטיות", en: "Relevance check" },
  "bulk.doneTitle": { he: "סיימת את כל הלידים!", en: "You finished all the leads!" },
  "bulk.doneCount": { he: "שלחת {sent} מתוך {total}.", en: "You sent {sent} of {total}." },
  "bulk.close": { he: "סגור", en: "Close" },
  "bulk.progress": { he: "ליד {n} מתוך {total} · לחיצה תפתח וואטסאפ עם ההודעה מוכנה. שלח, וחזור לכאן ל\"הבא\".", en: "Lead {n} of {total} · Clicking opens WhatsApp with the message ready. Send, then come back here for “Next”." },
  "bulk.sentReopen": { he: "נשלח — פתח שוב", en: "Sent — open again" },
  "bulk.openSend": { he: "פתח וואטסאפ ושלח", en: "Open WhatsApp and send" },
  "bulk.next": { he: "הבא", en: "Next" },
  "filters.searchPh": { he: "חיפוש: שם או טלפון", en: "Search: name or phone" },
  "filters.allTeam": { he: "כל אנשי הצוות", en: "All team members" },
  "notes.addNote": { he: "הוספת הערה", en: "Add note" },
  "notes.errEmpty": { he: "צריך למלא תוכן הערה לפני השמירה.", en: "You must enter note content before saving." },
  "notes.errSave": { he: "שמירת ההערה נכשלה. ההערה לא נמחקה — נסו לשלוח שוב.", en: "Saving the note failed. The note wasn’t lost — try sending again." },
  "lead.back": { he: "חזרה לכל הלידים", en: "Back to all leads" },
  "lead.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "lead.contactDetails": { he: "פרטי התקשרות", en: "Contact details" },
  "lead.pageUrl": { he: "כתובת הדף", en: "Page URL" },
  "lead.owner": { he: "איש צוות מטפל", en: "Assigned owner" },
  "lead.reminderHint": { he: "קבעו מתי לחזור אל הליד — יופיע ב\"משימות היום\" בדשבורד.", en: "Set when to follow up — it will appear in “Today’s tasks” on the dashboard." },
  "lead.dealHint": { he: "שווי משוער וסיכוי סגירה — מזין את צנרת המכירות בדשבורד.", en: "Estimated value and close probability — feeds the sales pipeline on the dashboard." },
  "lead.waGreeting": { he: "היי {name}, כאן טל מ-China Israel בקשר לפנייה שלך ל-{source}.", en: "היי {name}, כאן טל מ-China Israel בקשר לפנייה שלך ל-{source}." },
  "scripts.title": { he: "הודעות מכירה מוכנות", en: "Ready-made sales messages" },
  "scripts.subtitle": { he: "השם של הליד כבר מוכנס. לחצו \"העתק\" או \"שלח בוואטסאפ\" — ותוכלו לערוך לפני השליחה.", en: "The lead’s name is already filled in. Tap “Copy” or “Send on WhatsApp” — you can edit before sending." },
  "scripts.copy": { he: "העתק", en: "Copy" },
  "scripts.copied": { he: "הועתק", en: "Copied" },
  "scripts.sendWa": { he: "שלח בוואטסאפ", en: "Send on WhatsApp" },
  "addLead.err.not_configured": { he: "קריאת צילומים לא מוגדרת עדיין (חסר מפתח AI). אפשר למלא ידנית.", en: "Screenshot reading isn’t set up yet (missing AI key). You can fill in manually." },
  "addLead.err.bad_api_key": { he: "מפתח ה-AI לא תקין. בדוק את ההגדרות, או מלא ידנית.", en: "The AI key is invalid. Check the settings, or fill in manually." },
  "addLead.err.ai_error": { he: "ה-AI לא הצליח לקרוא את התמונה. נסה צילום ברור יותר, או מלא ידנית.", en: "The AI couldn’t read the image. Try a clearer screenshot, or fill in manually." },
  "addLead.err.parse_failed": { he: "לא הצלחתי לחלץ פרטים מהתמונה. נסה צילום אחר, או מלא ידנית.", en: "Couldn’t extract details from the image. Try another screenshot, or fill in manually." },
  "addLead.err.network_error": { he: "בעיית רשת בקריאת התמונה. נסה שוב.", en: "Network problem while reading the image. Try again." },
  "addLead.err.file_too_large": { he: "התמונה גדולה מדי (מקסימום 8MB).", en: "The image is too large (max 8MB)." },
  "addLead.err.invalid_upload": { he: "קובץ לא תקין. העלה תמונה (PNG/JPG).", en: "Invalid file. Upload an image (PNG/JPG)." },
  "addLead.err.readError": { he: "שגיאה בקריאת התמונה. נסה שוב, או מלא ידנית.", en: "Error reading the image. Try again, or fill in manually." },
  "addLead.err.required": { he: "שם וטלפון הם שדות חובה.", en: "Name and phone are required." },
  "addLead.ocr.title": { he: "מילוי אוטומטי מצילום מסך", en: "Auto-fill from a screenshot" },
  "addLead.ocr.subtitle": { he: "העלה צילום מסך של הליד מ-Meta (מרכז הלידים) או מוואטסאפ — והפרטים יתמלאו לבד. תמיד אפשר לתקן ידנית.", en: "Upload a screenshot of the lead from Meta (Leads Center) or WhatsApp — the fields fill in automatically. You can always edit manually." },
  "addLead.ocr.reading": { he: "קורא את הפרטים…", en: "Reading the details…" },
  "addLead.ocr.clickUpload": { he: "לחץ להעלאת צילום מסך", en: "Click to upload a screenshot" },
  "addLead.ocr.fileHint": { he: "PNG / JPG · עד 8MB", en: "PNG / JPG · up to 8MB" },
  "addLead.ocr.filled": { he: "הפרטים מולאו — בדוק ואשר בטופס שמשמאל.", en: "Details filled in — review and confirm in the form." },
  "addLead.ocr.previewAlt": { he: "תצוגת הצילום", en: "Screenshot preview" },
  "addLead.form.title": { he: "פרטי הליד", en: "Lead details" },
  "addLead.form.fullName": { he: "שם מלא *", en: "Full name *" },
  "addLead.form.fullNamePh": { he: "לדוגמה: נתן חלפון", en: "e.g. John Smith" },
  "addLead.form.phone": { he: "טלפון *", en: "Phone *" },
  "addLead.form.email": { he: "אימייל", en: "Email" },
  "addLead.form.business": { he: "שם העסק", en: "Business name" },
  "addLead.form.optional": { he: "אופציונלי", en: "Optional" },
  "addLead.form.source": { he: "מקור", en: "Source" },
  "addLead.form.note": { he: "הערה", en: "Note" },
  "addLead.form.notePh": { he: "אופציונלי — למשל: וואטסאפ בלבד", en: "Optional — e.g. WhatsApp only" },
  "addLead.form.saving": { he: "שומר…", en: "Saving…" },
  "addLead.form.submit": { he: "הוסף ליד ל-CRM", en: "Add lead to CRM" },
  "content.hero.title": { he: "הירו (מעל הקיפול)", en: "Hero (above the fold)" },
  "content.hero.line1": { he: "כותרת — שורה 1", en: "Headline — line 1" },
  "content.hero.line2": { he: "כותרת — שורה 2 (מוצגת בהדגשה)", en: "Headline — line 2 (shown emphasized)" },
  "content.hero.sub": { he: "תת-כותרת", en: "Subheadline" },
  "content.heroPos.title": { he: "מיקום תמונת המוצר בהירו", en: "Product image position in the hero" },
  "content.heroPos.note": { he: "רלוונטי רק במסך רחב (מחשב) — במובייל התמונה ממורכזת ולא מושפעת. אחרי גרירת הסליידר, שמרו ובדקו בדף האמיתי.", en: "Only matters on wide screens (desktop) — on mobile the image is centered and unaffected. After dragging the slider, save and check on the live page." },
  "content.heroPos.x": { he: "אופקי (ימין/שמאל)", en: "Horizontal (right/left)" },
  "content.heroPos.y": { he: "אנכי (מעלה/מטה)", en: "Vertical (up/down)" },
  "content.heroPos.reset": { he: "איפוס למיקום המומלץ", en: "Reset to recommended position" },
  "content.problems.title": { he: "הבעיה (5 כרטיסים)", en: "The problem (5 cards)" },
  "content.steps.title": { he: "איך זה עובד (4 שלבים)", en: "How it works (4 steps)" },
  "content.steps.stepTitle": { he: "כותרת השלב", en: "Step title" },
  "content.steps.stepText": { he: "תיאור השלב", en: "Step description" },
  "content.whyUs.title": { he: "למה לבחור בנו (6 פריטים)", en: "Why choose us (6 items)" },
  "content.results.title": { he: "התוצאה (6 פריטים)", en: "The result (6 items)" },
  "content.saveFailed": { he: "השמירה נכשלה. נסו שוב.", en: "Save failed. Try again." },
  "content.saving": { he: "שומר…", en: "Saving…" },
  "content.saved": { he: "נשמר", en: "Saved" },
  "content.saveTexts": { he: "שמירת טקסטים", en: "Save texts" },
  "content.img.heroOverride": { he: "תמונת הירו (מחליפה את תמונת המוצר הראשית)", en: "Hero image (replaces the main product image)" },
  "content.img.product": { he: "תמונות מוצר (גלריה)", en: "Product images (gallery)" },
  "content.img.installations": { he: "תמונות מהשטח (התקנות אצל לקוחות)", en: "Field photos (customer installations)" },
  "content.img.clientLogos": { he: "לוגואי לקוחות", en: "Client logos" },
  "content.img.blobNeeded": { he: "העלאת תמונות דורשת הפעלת Vercel Blob בפרויקט — פנו למי שמנהל את האתר.", en: "Image upload requires Vercel Blob to be enabled on the project — contact whoever manages the site." },
  "content.img.uploadFailed": { he: "ההעלאה נכשלה. נסו שוב.", en: "Upload failed. Try again." },
  "content.img.deleteFailed": { he: "המחיקה נכשלה. נסו שוב.", en: "Delete failed. Try again." },
  "content.img.emptySingle": { he: "אין תמונה מותאמת — מוצגת תמונת ברירת המחדל מהקוד.", en: "No custom image — the default from the code is shown." },
  "content.img.emptyMulti": { he: "אין תמונות שהועלו — מוצגות תמונות ברירת המחדל מהתיקייה בקוד.", en: "No uploaded images — the defaults from the code folder are shown." },
  "content.img.removeAria": { he: "הסרת תמונה", en: "Remove image" },
  "content.img.uploading": { he: "מעלה…", en: "Uploading…" },
  "content.img.uploadReplace": { he: "העלאת/החלפת תמונה", en: "Upload/replace image" },
  "content.img.upload": { he: "העלאת תמונה", en: "Upload image" },
  "pipeline.breakdown": { he: "פילוח הצנרת לפי סיכוי", en: "Pipeline breakdown by probability" },
  "pipeline.high": { he: "גבוה", en: "High" },
  "pipeline.medium": { he: "בינוני", en: "Medium" },
  "pipeline.low": { he: "נמוך", en: "Low" },

  // ---- ווידג'ט לחיצות CTA (CtaClicksWidget) ----
  "cta.title": {
    he: "לחיצות וואטסאפ / טלפון בדף הנחיתה",
    en: "WhatsApp / phone clicks on the landing page",
  },
  "cta.last30": { he: "30 יום אחרונים", en: "Last 30 days" },
  "cta.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "cta.phone": { he: "טלפון", en: "Phone" },
  "cta.empty": { he: "אין עדיין לחיצות מתועדות.", en: "No clicks recorded yet." },
  "cta.type.whatsapp": { he: "וואטסאפ", en: "WhatsApp" },
  "cta.type.phone": { he: "טלפון", en: "Phone" },
  "cta.loc.hero": { he: "הירו", en: "Hero" },
  "cta.loc.header": { he: "תפריט עליון", en: "Header" },
  "cta.loc.header_mobile": { he: "תפריט עליון (מובייל)", en: "Header (mobile)" },
  "cta.loc.floating": { he: "כפתור צף", en: "Floating button" },
  "cta.loc.mid_cta": { he: "אמצע הדף", en: "Mid-page" },
  "cta.loc.contact": { he: "יצירת קשר", en: "Contact" },
  "cta.loc.footer": { he: "פוטר", en: "Footer" },

  // ---- ווידג'ט משימות להיום (TodayTasksWidget) ----
  "tasks.title": { he: "משימות להיום — צריך לחזור", en: "Today's tasks — needs follow-up" },
  "tasks.callAria": { he: "חיוג ל-", en: "Call " },
  "tasks.whatsappAria": { he: "WhatsApp ל-", en: "WhatsApp " },
  "tasks.waGreeting": {
    // {name} מוחלף בשם הליד בזמן ריצה
    he: "היי {name}, כאן טל מ-China Israel — רציתי לחזור אליך בהמשך לפנייה.",
    en: "Hi {name}, this is Tal from China Israel — I wanted to follow up on your inquiry.",
  },

  // ---- הערות פנימיות (NotesList) ----
  "notes.title": { he: "הערות פנימיות", en: "Internal notes" },
  "notes.empty": { he: "אין הערות עדיין.", en: "No notes yet." },
  "notes.addingAs": { he: "מוסיף/ה כ:", en: "Adding as:" },
  "notes.placeholder": { he: "הוספת הערה…", en: "Add a note…" },
  "notes.addButton": { he: "הוספת הערה", en: "Add note" },
  "notes.saving": { he: "שומר…", en: "Saving…" },
  "notes.emptyError": {
    he: "צריך למלא תוכן הערה לפני השמירה.",
    en: "Please enter note content before saving.",
  },
  "notes.saveFailed": {
    he: "שמירת ההערה נכשלה. ההערה לא נמחקה — נסו לשלוח שוב.",
    en: "Saving the note failed. Your note wasn't lost — please try sending again.",
  },

  // ---- בחירת תזכורת (FollowupPicker) ----
  "followup.notePlaceholder": { he: "על מה לחזור? (לא חובה)", en: "What to follow up on? (optional)" },
  "followup.update": { he: "עדכן תזכורת", en: "Update reminder" },
  "followup.set": { he: "קבע תזכורת", en: "Set reminder" },
  "followup.done": { he: "בוצע", en: "Done" },
  "followup.failed": { he: "העדכון נכשל. נסו שוב.", en: "The update failed. Please try again." },

  // ---- בדיקת רלוונטיות לכולם (BulkRelevanceButton) ----
  "relevance.button": { he: "בדיקת רלוונטיות לכולם", en: "Relevance check for everyone" },
  "relevance.heading": { he: "בדיקת רלוונטיות", en: "Relevance check" },
  "relevance.doneTitle": { he: "סיימת את כל הלידים!", en: "You've finished all the leads!" },
  "relevance.doneSentPrefix": { he: "שלחת", en: "You sent" },
  "relevance.doneSentOf": { he: "מתוך", en: "of" },
  "relevance.close": { he: "סגור", en: "Close" },
  "relevance.progressLead": { he: "ליד", en: "Lead" },
  "relevance.progressOf": { he: "מתוך", en: "of" },
  "relevance.progressHint": {
    he: 'לחיצה תפתח וואטסאפ עם ההודעה מוכנה. שלח, וחזור לכאן ל"הבא".',
    en: 'Clicking opens WhatsApp with the message ready. Send it, then come back here for "Next".',
  },
  "relevance.sendReopen": { he: "נשלח — פתח שוב", en: "Sent — open again" },
  "relevance.send": { he: "פתח וואטסאפ ושלח", en: "Open WhatsApp and send" },
  "relevance.next": { he: "הבא", en: "Next" },
  "relevance.message": {
    // {first} מוחלף בשם הפרטי בזמן ריצה
    he:
      "היי {first} 🙂 כאן טל מ-China Israel.\n" +
      "פנית אלינו בעבר לגבי מסך פרסום לעסק, ואני עושה סדר בפניות הפתוחות.\n\n" +
      "רק כדי לדעת איך להתקדם — הנושא עדיין רלוונטי עבורך?\n" +
      "אם כן, אשמח להתאים לך את המסך הנכון ולשלוח מחיר. אם לא הזמן — תגיד לי ואשאיר אותך בשקט 🙏",
    en:
      "Hi {first} 🙂 this is Tal from China Israel.\n" +
      "You reached out to us a while ago about an advertising screen for your business, and I'm tidying up the open inquiries.\n\n" +
      "Just so I know how to move forward — is this still relevant for you?\n" +
      "If so, I'd be glad to match you with the right screen and send a price. If it's not the right time — just let me know and I'll leave you be 🙏",
  },

  // ---- ניהול משתמשים (UsersManager) ----
  "usersManager.allFieldsRequired": { he: "כל השדות חובה", en: "All fields are required" },
  "usersManager.createFailed": { he: "שגיאה בעת יצירת משתמש", en: "Failed to create the user" },
  "usersManager.deleteConfirm": { he: "בטוח שברצונך למחוק משתמש זה?", en: "Are you sure you want to delete this user?" },
  "usersManager.deleteFailed": { he: "שגיאה בעת מחיקת משתמש", en: "Failed to delete the user" },
  "usersManager.resetSuccess": { he: "סיסמה אופסה בהצלחה", en: "Password reset successfully" },
  "usersManager.resetFailed": { he: "שגיאה בעת איפוס סיסמה", en: "Failed to reset the password" },
  "usersManager.resetTitle": { he: "איפוס סיסמה", en: "Reset password" },
  "usersManager.resetPrompt": { he: "הזן סיסמה חדשה לאיש הצוות הזה:", en: "Enter a new password for this team member:" },
  "usersManager.newPasswordPlaceholder": { he: "סיסמה חדשה", en: "New password" },
  "usersManager.updating": { he: "מעדכן…", en: "Updating…" },
  "usersManager.updatePassword": { he: "עדכון סיסמה", en: "Update password" },
  "usersManager.addTitle": { he: "הוספת משתמש חדש", en: "Add a new user" },
  "usersManager.fullNamePlaceholder": { he: "שם מלא", en: "Full name" },
  "usersManager.usernamePlaceholder": { he: "שם משתמש", en: "Username" },
  "usersManager.tempPasswordPlaceholder": { he: "סיסמה זמנית", en: "Temporary password" },
  "usersManager.creating": { he: "יוצר…", en: "Creating…" },

  // ---- עורך הרשאות קמפיין (UserSourcesEditor) ----
  "userSources.allCampaignsAdmin": { he: "כל הקמפיינים (מנהל)", en: "All campaigns (admin)" },
  "userSources.allCampaigns": { he: "כל הקמפיינים", en: "All campaigns" },

  // ---- טופס הוספת ליד (AddLeadForm) ----
  "addLead.autofillTitle": { he: "מילוי אוטומטי מצילום מסך", en: "Auto-fill from a screenshot" },
  "addLead.autofillHint": {
    he: "העלה צילום מסך של הליד מ-Meta (מרכז הלידים) או מוואטסאפ — והפרטים יתמלאו לבד. תמיד אפשר לתקן ידנית.",
    en: "Upload a screenshot of the lead from Meta (Leads Center) or WhatsApp — the details will fill in on their own. You can always edit manually.",
  },
  "addLead.reading": { he: "קורא את הפרטים…", en: "Reading the details…" },
  "addLead.uploadCta": { he: "לחץ להעלאת צילום מסך", en: "Click to upload a screenshot" },
  "addLead.uploadHint": { he: "PNG / JPG · עד 8MB", en: "PNG / JPG · up to 8MB" },
  "addLead.parsedOk": {
    he: "הפרטים מולאו — בדוק ואשר בטופס שמשמאל.",
    en: "The details were filled in — review and confirm in the form on the left.",
  },
  "addLead.previewAlt": { he: "תצוגת הצילום", en: "Screenshot preview" },
  "addLead.formTitle": { he: "פרטי הליד", en: "Lead details" },
  "addLead.fullName": { he: "שם מלא *", en: "Full name *" },
  "addLead.fullNamePlaceholder": { he: "לדוגמה: נתן חלפון", en: "e.g. Natan Halfon" },
  "addLead.phone": { he: "טלפון *", en: "Phone *" },
  "addLead.email": { he: "אימייל", en: "Email" },
  "addLead.businessName": { he: "שם העסק", en: "Business name" },
  "addLead.optional": { he: "אופציונלי", en: "Optional" },
  "addLead.source": { he: "מקור", en: "Source" },
  "addLead.note": { he: "הערה", en: "Note" },
  "addLead.notePlaceholder": { he: "אופציונלי — למשל: וואטסאפ בלבד", en: "Optional — e.g. WhatsApp only" },
  "addLead.submit": { he: "הוסף ליד ל-CRM", en: "Add lead to CRM" },
  "addLead.saving": { he: "שומר…", en: "Saving…" },
  "addLead.err.namePhoneRequired": { he: "שם וטלפון הם שדות חובה.", en: "Name and phone are required." },
  "addLead.err.saveFailed": { he: "שמירת הליד נכשלה. נסה שוב.", en: "Saving the lead failed. Please try again." },
  "addLead.err.generic": { he: "לא הצלחתי לקרוא את התמונה. מלא ידנית.", en: "Couldn't read the image. Fill in manually." },
  "addLead.err.noDetails": {
    he: "לא נמצאו פרטים בתמונה. נסה צילום ברור יותר, או מלא ידנית.",
    en: "No details found in the image. Try a clearer screenshot, or fill in manually.",
  },
  "addLead.err.readFailed": { he: "שגיאה בקריאת התמונה. נסה שוב, או מלא ידנית.", en: "Error reading the image. Try again, or fill in manually." },
  "addLead.parseErr.not_configured": {
    he: "קריאת צילומים לא מוגדרת עדיין (חסר מפתח AI). אפשר למלא ידנית.",
    en: "Screenshot reading isn't set up yet (missing AI key). You can fill in manually.",
  },
  "addLead.parseErr.bad_api_key": {
    he: "מפתח ה-AI לא תקין. בדוק את ההגדרות, או מלא ידנית.",
    en: "The AI key is invalid. Check the settings, or fill in manually.",
  },
  "addLead.parseErr.ai_error": {
    he: "ה-AI לא הצליח לקרוא את התמונה. נסה צילום ברור יותר, או מלא ידנית.",
    en: "The AI couldn't read the image. Try a clearer screenshot, or fill in manually.",
  },
  "addLead.parseErr.parse_failed": {
    he: "לא הצלחתי לחלץ פרטים מהתמונה. נסה צילום אחר, או מלא ידנית.",
    en: "Couldn't extract details from the image. Try a different screenshot, or fill in manually.",
  },
  "addLead.parseErr.network_error": { he: "בעיית רשת בקריאת התמונה. נסה שוב.", en: "Network problem reading the image. Please try again." },
  "addLead.parseErr.file_too_large": { he: "התמונה גדולה מדי (מקסימום 8MB).", en: "The image is too large (max 8MB)." },
  "addLead.parseErr.invalid_upload": { he: "קובץ לא תקין. העלה תמונה (PNG/JPG).", en: "Invalid file. Upload an image (PNG/JPG)." },

  // ---- סינון לידים (LeadFilters) ----
  "filters.searchPlaceholder": { he: "חיפוש: שם או טלפון", en: "Search: name or phone" },
  "filters.allStatuses": { he: "כל הסטטוסים", en: "All statuses" },
  "filters.allAssignees": { he: "כל אנשי הצוות", en: "All team members" },
  "filters.reset": { he: "איפוס", en: "Reset" },
  "filters.apply": { he: "סינון", en: "Filter" },

  // ---- שיוך מטפל (AssigneeEditor) ----
  "assignee.none": { he: "לא הוקצה מטפל", en: "No assignee" },
  "assignee.updateFailed": { he: "העדכון נכשל. נסו שוב.", en: "The update failed. Please try again." },

  // ---- שינוי סטטוס (StatusChanger) ----
  "statusChanger.aria": { he: "שינוי סטטוס", en: "Change status" },
  "statusChanger.updateFailed": { he: "עדכון הסטטוס נכשל. נסו שוב.", en: "The status update failed. Please try again." },

  // ---- כפתור חזרה (BackButton) ----
  "backButton.default": { he: "חזרה", en: "Back" },

  // ---- מתג תצוגה (ViewToggle) ----
  "viewToggle.table": { he: "טבלה", en: "Table" },
  "viewToggle.board": { he: "לוח", en: "Board" },

  // ---- היסטוריית סטטוסים (StatusHistoryTimeline) ----
  "statusHistory.title": { he: "היסטוריית סטטוסים", en: "Status history" },

  // ---- דף הוספת ליד (add-lead page) ----
  "addLeadPage.title": { he: "הוספת ליד", en: "Add Lead" },
  "addLeadPage.subtitle": {
    he: "העלה צילום מסך של ליד מ-Meta והפרטים יתמלאו אוטומטית, או מלא ידנית.",
    en: "Upload a screenshot of a lead from Meta and the details fill in automatically, or enter them manually.",
  },

  // ---- דף ניהול משתמשים (users page) ----
  "usersPage.title": { he: "ניהול משתמשים", en: "Manage Users" },
  "usersPage.subtitle": { he: "ניהול חשבונות אנשי הצוות וסיסמאות.", en: "Manage team member accounts and passwords." },
};

/** מתרגם מפתח לשפה. חסר תרגום → נופל לעברית → מחזיר את המפתח. */
export function t(lang: Lang, key: string): string {
  const entry = MESSAGES[key];
  if (!entry) return key;
  return entry[lang] || entry.he || key;
}
