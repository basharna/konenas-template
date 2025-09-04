
/**
 * Color constants for light and dark themes.
 * 
 * This object contains color definitions for both light and dark color schemes,
 * providing a consistent color palette throughout the application.
 * 
 * @example
 * ```typescript
 * import { Colors } from '@/constants/Colors';
 * 
 * const textColor = Colors.light.text;
 * const backgroundColor = Colors.dark.background;
 * ```
 */

export const Colors = {
  light: {
    text: "#11181C",
    background: "#F5F5F7",
    surface: "#FFFFFF",
    surfaceVariant: "#F9FAFB",
    secondarySurface: "#F3F4F6",
    tertiarySurface: "#E5E7EB",
    tint: "#93C5FD",
    secondary: "#6366F1",
    tertiary: "#34D399",
    card: "#FFFFFF",
    divider: "#E5E7EB",
    textPrimary: "#111827",
    textSecondary: "#6B7280",
  },
  dark: {
    text: "#ECEDEE",
    background: "black",
    surface: "#121212",
    surfaceVariant: "#1C1C1C",
    secondarySurface: "#1F1F1F",
    tertiarySurface: "#242424",
    tint: "#A1C9F1",
    secondary: "#6366F1",
    tertiary: "#7BD389",
    card: "#1C1C1C",
    divider: "#2A2A2A",
    textPrimary: "#FFFFFF",
    textSecondary: "#A0A0A0",
  },
};
