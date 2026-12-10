import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Mirrors a directional icon (arrows) on right-to-left pages. */
export const flipInRtl = "rtl:-scale-x-100";
