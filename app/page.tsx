import Link from "next/link";
import { ArrowLeft, LayoutTemplate } from "lucide-react";
import { landingPages } from "@/lib/landing-pages";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-brand-navy text-white">
      {/* רקע דקורטיבי */}
      <div className="pointer-events-none absolute inset-0 bg-cyan-glow" />

      <div className="container-page relative py-20">
        <header className="mb-14 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/70">
            <LayoutTemplate className="h-4 w-4 text-brand-cyan" />
            מרכז דפי הנחיתה
          </div>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            China Israel <span className="text-gradient">דפי נחיתה</span>
          </h1>
          <p className="mt-4 text-lg text-white/60">
            כל דפי הנחיתה של החברה במקום אחד. לחצו על דף כדי לצפות בו, או שכפלו
            תיקייה תחת <code className="text-brand-cyan">app/lp</code> כדי ליצור
            קמפיין חדש.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {landingPages.map((page) => (
            <Link
              key={page.slug}
              href={`/lp/${page.slug}`}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-brand-cyan/50 hover:bg-white/[0.06]"
            >
              <div>
                {page.tag && (
                  <span className="mb-3 inline-block rounded-md bg-brand-cyan/15 px-2.5 py-1 text-xs font-medium text-brand-cyan">
                    {page.tag}
                  </span>
                )}
                <h2 className="text-xl font-bold">{page.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {page.description}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-brand-cyan">
                צפייה בדף
                <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
