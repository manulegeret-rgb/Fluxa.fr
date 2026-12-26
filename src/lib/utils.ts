import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Espace insécable avant « : ; ! ? » : évite une ponctuation seule en début de ligne. */
export const nbsp = (s: string) => s.replace(/ ([:;!?])/g, "\u00a0$1");
