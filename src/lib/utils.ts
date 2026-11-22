import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// tailwind-merge only knows Tailwind's stock scales. The brand's own sizes
// (text-micro, text-eyebrow, text-display…) looked like colours to it, so
// `text-micro text-accent` silently lost its font size. Register them.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["micro", "eyebrow", "display-sm", "display", "display-lg", "display-xl"] }],
      tracking: [{ tracking: ["luxe", "wordmark"] }],
    },
  },
});

/** Merge conditional class names and de-duplicate conflicting Tailwind utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
