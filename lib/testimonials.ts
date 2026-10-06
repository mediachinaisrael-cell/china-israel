export type Testimonial = {
  quote: string;
  name: string;
  business: string;
};

/**
 * עדויות לקוחות אמיתיות בלבד. אין להוסיף כאן שום ציטוט/שם שלא אושר
 * במפורש על ידי הלקוח עצמו — ראו CLAUDE.md: "אם אין — לא להמציא".
 * המערך ריק כרגע; Testimonials.tsx מרונדר כ-null כל עוד הוא ריק.
 */
export const testimonials: Testimonial[] = [];
