"use client";

import { useRef, useState } from "react";
import ProductShot from "@/components/coc/ProductShot";

type HeroScreenShotProps = {
  src: string;
  alt: string;
  className?: string;
  /** יחס גובה-רוחב של המסגרת — מותאם לצורת התמונה (מסך עומד = צר וגבוה) */
  ratio?: string;
};

/**
 * תמונת המסך בהירו — רקע שקוף, ריחוף רך מתמשך (animate-float),
 * והטיה עדינה בתלת-מימד שעוקבת אחרי העכבר (parallax tilt) לתחושת עומק
 * פרימיום. מכבד prefers-reduced-motion: מי שביקש פחות תנועה מקבל תמונה
 * סטטית לגמרי. במגע/מובייל אין hover אז פשוט נשאר הריחוף הרך.
 */
export default function HeroScreenShot({ src, alt, className = "", ratio }: HeroScreenShotProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    // מיקום העכבר יחסית למרכז, בטווח -0.5..0.5
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    // הטיה עדינה — עד ~8 מעלות, הפוך בציר Y כדי שיֵרָאֶה טבעי
    setTilt({ x: -py * 8, y: px * 8 });
  }

  function handleLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group [perspective:1200px]"
    >
      <div
        className="motion-safe:animate-float transition-transform duration-300 ease-out [transform-style:preserve-3d] will-change-transform"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <ProductShot src={src} alt={alt} className={className} ratio={ratio} priority />
      </div>
    </div>
  );
}
