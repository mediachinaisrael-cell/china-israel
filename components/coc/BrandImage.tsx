"use client";

import { useState, type ReactNode } from "react";

type BrandImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** מה להציג אם הקובץ עדיין לא הועלה (מונע אייקון "תמונה שבורה") */
  fallback?: ReactNode;
};

/**
 * מציג קובץ לוגו/מותג. אם הקובץ לא קיים עדיין — מציג fallback (או כלום)
 * במקום תמונה שבורה. כך אפשר לחבר את הקוד מראש ולהפיל את הקבצים אחר כך.
 */
export default function BrandImage({
  src,
  alt,
  className,
  fallback = null,
}: BrandImageProps) {
  const [ok, setOk] = useState(true);

  if (!ok) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setOk(false)}
      className={className}
    />
  );
}
