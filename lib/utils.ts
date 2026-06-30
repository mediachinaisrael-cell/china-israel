import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** מאחד מחלקות Tailwind בצורה חכמה (ללא כפילויות/התנגשויות) */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
