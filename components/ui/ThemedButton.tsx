import React from "react";
import {
  ActivityIndicator,
  GestureResponderEvent,
  Platform,
  Pressable,
  PressableStateCallbackType,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  useColorScheme,
  View,
  ViewStyle,
} from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";
import { getContrastingTextColor } from "@/utils/utils";


export type ThemedButtonProps = {
  /**
   * The text rendered inside the button.
   */
  title: string;
  /**
   * Called when the button is pressed.
   */
  onPress?: (event: GestureResponderEvent) => void;
  /**
   * Whether the button is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether to show a loading spinner and disable interaction.
   * @default false
   */
  loading?: boolean;

  /**
   * Override the background color of the button.
   */
  backgroundColor?: string;

  /**
   * Override the background color in light mode.
   * When omitted, uses the theme `tint` color.
   */
  lightColor?: string;
  /**
   * Override the background color in dark mode.
   * When omitted, uses the theme `tint` color.
   */
  darkColor?: string;
  /**
   * Fixed height of the button.
   * @default 52
   */
  height?: number;
  /**
   * Border radius of the button corners.
   * @default 26
   */
  radius?: number;
  /**
   * Optional element rendered to the left of the title (e.g., an icon).
   */
  left?: React.ReactNode;
  /**
   * Optional element rendered to the right of the title (e.g., an icon).
   */
  right?: React.ReactNode;
  /**
   * Style for the button container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Style for the button text.
   */
  textStyle?: StyleProp<TextStyle>;
  /**
   * Accessibility label for screen readers.
   */
  accessibilityLabel?: string;
};

/**
 * A themed button component.
 * - Adapts to the current color scheme via `useThemeColor`.
 * - Defaults: background = theme `tint`, height = 52, radius = 26.
 */
export function ThemedButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  lightColor,
  darkColor,
  height = 52,
  radius = 26,
  left,
  right,
  style,
  textStyle,
  accessibilityLabel,
  backgroundColor,
}: ThemedButtonProps) {
  const themeBg = 
    useThemeColor("tint", { light: lightColor, dark: darkColor });
  const bg = backgroundColor ?? themeBg;
  const colorScheme = useColorScheme() ?? "light";
  const textColor = React.useMemo(() => getContrastingTextColor(bg), [bg]);
  const isDisabled = disabled || loading;

  const baseStyle: ViewStyle = {
    height,
    borderRadius: radius,
    backgroundColor: bg,
  };

  const content = (
    <View style={styles.content}>
      {left ? <View style={styles.affix}>{left}</View> : null}
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <Text style={[styles.title, { color: textColor }, textStyle]}>
          {title}
        </Text>
      )}
      {right ? <View style={styles.affix}>{right}</View> : null}
    </View>
  );

  const styleFromState = ({ pressed }: PressableStateCallbackType) => [
    styles.button,
    baseStyle,
    pressed && !isDisabled ? styles.pressed : null,
    isDisabled ? styles.disabled : null,
    style,
  ];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      onPress={isDisabled ? undefined : onPress}
      disabled={isDisabled}
      android_ripple={{
        color:
          colorScheme === "dark"
            ? "rgba(255,255,255,0.12)"
            : "rgba(0,0,0,0.08)",
      }}
      style={styleFromState}
      hitSlop={8}
      testID="themed-button"
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 52,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  pressed: Platform.select({
    ios: { opacity: 0.6 },
    default: {},
  }),
  disabled: {
    opacity: 0.6,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  affix: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default ThemedButton;
