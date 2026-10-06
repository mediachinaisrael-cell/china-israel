import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/testimonials";
import Reveal from "@/components/coc/Reveal";

type TestimonialsProps = {
  items: Testimonial[];
};

export default function Testimonials({ items }: TestimonialsProps) {
  if (items.length === 0) return null;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <Reveal key={t.name} delay={i * 80}>
          <div className="card-light flex h-full flex-col gap-4 p-6">
            <Quote className="h-6 w-6 text-brand-cyan" />
            <p className="flex-1 text-sm leading-relaxed text-slate-700">{t.quote}</p>
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.name}</p>
              <p className="text-xs text-slate-500">{t.business}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
