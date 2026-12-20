import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Strips file-index numbering prefixes from task titles.
 * E.g.: "Watch: 2. Execution Context" -> "Watch: Execution Context"
 *       "Watch: 04. Variable Declarations" -> "Watch: Variable Declarations"
 *       "Watch: 03 STATIC ARRAYS" -> "Watch: STATIC ARRAYS"
 */
export function formatTaskTitle(title: string): string {
  if (!title) return "";
  return title.replace(/^(Watch:\s*)\d+[\.\s\-]+/, "$1");
}
