import { Colors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

/**
 * Hook to get a themed color value based on the current color scheme.
 * 
 * This hook retrieves a color value from the Colors constant based on the current
 * color scheme (light or dark). It allows for optional theme-specific overrides
 * through the themeProps parameter.
 * 
 * @param colorName - The name of the color property to retrieve from the Colors object
 * @param themeProps - Optional object containing light and dark color overrides
 * @param themeProps.light - Color value to use in light mode (overrides default)
 * @param themeProps.dark - Color value to use in dark mode (overrides default)
 * @returns The color value as a string
 * 
 * @example
 * ```typescript
 * // Get the default text color for current theme
 * const textColor = useThemeColor('text');
 * 
 * // Get background color with custom overrides
 * const backgroundColor = useThemeColor('background', {
 *   light: '#FFFFFF',
 *   dark: '#000000'
 * });
 * ```
 */
export function useThemeColor(
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark,
  themeProps?: { light?: string; dark?: string }
) {
  const theme = useColorScheme() ?? "light";
  const colorFromProps = themeProps?.[theme];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[theme][colorName];
  }
}

/**
 * Hook to get all theme colors for the current color scheme.
 * 
 * This hook returns the complete color palette object for the current
 * color scheme (light or dark mode).
 * 
 * @returns Object containing all color values for the current theme
 * 
 * @example
 * ```typescript
 * const colors = themeColors();
 * const textColor = colors.text;
 * const backgroundColor = colors.background;
 * ```
 */
export function themeColors() {
  const theme = useColorScheme() ?? "light";
  return Colors[theme];
}
