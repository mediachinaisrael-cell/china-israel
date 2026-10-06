type LogoWallProps = {
  logos: string[];
};

/**
 * שורת לוגואים של לקוחות. מרונדר כ-null אם אין עדיין לוגואים אמיתיים —
 * ראו lib/gallery.ts listImages("client-logos"): מחזיר [] כל עוד התיקייה
 * ריקה, כדי שלא יוצג משהו מזויף/ריק בדף.
 */
export default function LogoWall({ logos }: LogoWallProps) {
  if (logos.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
      {logos.map((src) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="h-8 w-auto object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0 sm:h-10"
        />
      ))}
    </div>
  );
}
