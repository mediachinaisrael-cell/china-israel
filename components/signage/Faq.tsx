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
    question: "אילו גדלי מסך יש?",
    answer:
      'תלוי בסוג המסך: מ-10.1" בעמדות הדלפקיות ועד מסכי ענק של 98" במסכי הקיר ובשלטי הרצפה. נבחר יחד את הגודל המתאים לחלל שלכם.',
  },
  {
    question: "צריך לחדש תוכן ידנית בכל מסך בנפרד?",
    answer:
      "לא. תוכנת ה-DMM מאפשרת לעדכן ולתזמן תוכן על כל המסכים בעסק (או ברשת סניפים) במקביל, מכל מקום בעולם.",
  },
  {
    question: "המסכים מתאימים גם לחוץ?",
    answer:
      "כן — הקיוסק החיצוני בנוי לעמוד בתנאי מזג אוויר קשים: גשם, שלג, שמש ישירה ולחות.",
  },
  {
    question: "התוכנה עובדת רק על מסכים שלכם?",
    answer:
      "היא עובדת על כל טלוויזיה עם חיבור HDMI, וגם על מסכי China Israel Group הקנייניים עם Android או Windows.",
  },
  {
    question: "יש עלות או התחייבות בייעוץ הראשוני?",
    answer: "לא. הייעוץ חינמי ולא מחייב אתכם בכלל.",
  },
  {
    question: "יש תמיכה אחרי ההתקנה?",
    answer:
      "בהחלט — שירות ותמיכה מקומיים בישראל, וליווי צמוד גם הרבה אחרי שהמסכים עולים לאוויר.",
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
                aria-controls={`signage-faq-panel-${i}`}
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
                id={`signage-faq-panel-${i}`}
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
