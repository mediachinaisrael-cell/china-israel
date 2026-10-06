"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/coc/Reveal";

type FaqItem = {
  question: string;
  answer: string;
};

const ITEMS: FaqItem[] = [
  {
    question: "כמה זמן לוקחת ההטמעה?",
    answer:
      "משך ההטמעה תלוי בגודל העסק ומספר הסניפים — נקבע יחד בשיחת הייעוץ החינמית ותקבלו לוח זמנים מדויק מראש.",
  },
  {
    question: "ההדרכה כלולה?",
    answer:
      "כן, ההדרכה מלאה וכלולה — הצוות שלכם ילמד להשתמש במערכת בקלות מהיום הראשון.",
  },
  {
    question: "המערכת מתחברת למערכות הקיימות שלנו?",
    answer:
      "כן, בודקים ומתאימים את החיבור למערכות הקופה וה-ERP הקיימות שלכם בשלב הייעוץ.",
  },
  {
    question: "יש תמיכה אחרי ההתקנה?",
    answer:
      "בהחלט — שירות ותמיכה מקומיים בישראל, וליווי צמוד גם הרבה אחרי שהמערכת עולה לאוויר.",
  },
  {
    question: "יש עלות או התחייבות בהדגמה?",
    answer: "לא. ההדגמה חינמית ולא מחייבת אתכם בכלל.",
  },
  {
    question: "מה קורה עם הכסף שנכנס למערכת?",
    answer:
      "נשמר בתא נעול ומאובטח בתוך העמדה עד לפינוי, עם גישה למורשים בלבד.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-2xl space-y-3">
      {ITEMS.map((item, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={item.question} delay={i * 60}>
            <div className="card-light overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full min-h-[44px] items-center justify-between gap-4 px-5 py-4 text-right"
              >
                <span className="font-medium text-slate-900">{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                id={`faq-panel-${i}`}
                className={`px-5 text-sm leading-relaxed text-slate-600 transition-all ${
                  isOpen ? "max-h-40 pb-5 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                }`}
              >
                {item.answer}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
