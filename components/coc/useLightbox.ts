"use client";

import { useCallback, useEffect, useState } from "react";

/** מצב פתיחה/סגירה/ניווט של תצוגה מוגדלת, משותף בין Gallery ו-InstallationsPuzzle */
export function useLightbox(length: number) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: number) =>
      setActive((i) => (i === null ? i : (i + dir + length) % length)),
    [length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // RTL: חץ שמאלה = הבא, חץ ימינה = הקודם
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, step]);

  return { active, setActive, close, step };
}
