"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect בצד הלקוח (מונע "הבהוב") ו-useEffect בצד השרת
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** עיכוב בכניסה (ms) — שימושי ל"מדורג" ברשימות */
  delay?: number;
  as?: keyof JSX.IntrinsicElements;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false); // האם להפעיל אנימציה בכלל
  const [shown, setShown] = useState(false);

  useIso(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return; // נשאר גלוי, בלי אנימציה
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [armed]);

  const Comp = Tag as any;
  return (
    <Comp
      ref={ref}
      style={armed ? { transitionDelay: `${delay}ms` } : undefined}
      className={[
        className,
        armed
          ? `transition-all duration-700 ease-out ${
              shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`
          : "",
      ].join(" ")}
    >
      {children}
    </Comp>
  );
}
