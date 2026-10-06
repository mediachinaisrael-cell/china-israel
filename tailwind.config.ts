import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // מותג China Israel
        brand: {
          cyan: "#0EA5E9",
          "cyan-bright": "#22D3EE",
          "sky-deep": "#0369A1",
          indigo: "#1E1B8B",
          "indigo-light": "#4338CA",
          black: "#0F0F0F",
          navy: "#0A0E1A",
        },
        // מותג דף הנחיתה של מסכי פרסום — סגול-פוקסיה, נבדל מ-Cash On Cloud
        signage: {
          violet: "#7C3AED",
          "violet-bright": "#A78BFA",
          deep: "#3B1670",
          pink: "#D946EF",
        },
        // משטחים כהים (חדר בקרה)
        ink: {
          950: "#070B14",
          900: "#0A0E1A",
          850: "#0D1320",
          800: "#111726",
          700: "#1A2233",
          600: "#283349",
        },
        // ירוק "כסף" לנתונים חיוביים / חיים
        money: "#34D399",
        warn: "#FBBF24",
        // פלטה בהירה למערכת ה-CRM הפנימית — נבדלת מדף הנחיתה הכהה
        crm: {
          bg: "#F1F5F9",
          surface: "#FFFFFF",
          border: "#E2E8F0",
          muted: "#64748B",
          accent: "#7C3AED",
          "accent-soft": "#F5F3FF",
        },
      },
      fontFamily: {
        display: ["var(--font-rubik)", "system-ui", "sans-serif"],
        sans: ["var(--font-assistant)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)",
        "cyan-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(34,211,238,0.20) 0%, rgba(10,14,26,0) 70%)",
        "signage-gradient": "linear-gradient(135deg, #7C3AED 0%, #D946EF 100%)",
        "violet-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(167,139,250,0.25) 0%, rgba(10,14,26,0) 70%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.18), 0 24px 70px -24px rgba(14,165,233,0.55)",
        "glow-violet": "0 0 0 1px rgba(167,139,250,0.18), 0 24px 70px -24px rgba(124,58,237,0.55)",
        card: "0 18px 50px -20px rgba(0,0,0,0.6)",
        "card-light": "0 24px 60px -24px rgba(15,23,42,0.25)",
        premium: "0 12px 40px rgba(15,23,42,.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "slide-in-row": {
          "0%": { opacity: "0", transform: "translateY(-10px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "draw-line": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        "slide-in-row": "slide-in-row 0.5s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
