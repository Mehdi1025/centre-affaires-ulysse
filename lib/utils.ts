import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fusionne des classes Tailwind sans conflit.
 * cn("px-2", condition && "px-4") -> résout correctement la spécificité.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
