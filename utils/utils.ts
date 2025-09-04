import Color from "color";

/**
 * Compute a legible text color (black or white) based on background color luminance.
 * Uses the `color` package, supporting hex, rgb(a), hsl(a), and named colors.
 * Falls back to white on parse errors.
 */
export function getContrastingTextColor(bg: string): string {
    try {
      const c = Color(bg);
      return c.isLight() ? "#000000" : "#FFFFFF";
    } catch {
      return "#FFFFFF";
    }
  }