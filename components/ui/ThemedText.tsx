import { StyleSheet, Text, type TextProps } from "react-native";

import { useThemeColor } from "@/hooks/useThemeColor";

function getStyleForType(type: ThemedTextProps["type"]) {
  if (!type) {
    return types.default;
  }
  return types[type];
}

export type ThemedTextProps = TextProps & {
  textColor?: string;
  lightColor?: string;
  darkColor?: string;
  type?: keyof typeof types;
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  textColor: textColorProp,
  type,
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor("text", { light: lightColor, dark: darkColor });
  const textColor = textColorProp ?? color;

  return (
    <Text
      style={[{ color: textColor }, getStyleForType(type), style]}
      {...rest}
    />
  );
}

const types = StyleSheet.create({
  default: {
    fontSize: 16,
    fontWeight: "normal",
  },
  defaultSemiBold: {
    fontSize: 16,
    fontWeight: "600",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  link: {
    fontSize: 16,
    color: "#0a7ea4",
  },
});
