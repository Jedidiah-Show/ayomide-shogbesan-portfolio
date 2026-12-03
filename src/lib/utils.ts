import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve conflicting Tailwind utilities.
 * Later arguments win. Accepts strings, arrays, objects, and `false`/`null`.
 *
 * @example
 * cn("px-2 py-1", isActive && "bg-primary", { "text-foreground": ok }, "px-4")
 * // -> "py-1 bg-primary?... text-foreground?... px-4" (conflicts resolved)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
