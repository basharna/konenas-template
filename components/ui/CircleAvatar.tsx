import { ThemedView } from "@/components/ui/ThemedView";
import { ThemedText } from "@/components/ui/ThemedText";
import { useThemeColor } from "@/hooks/useThemeColor";
import { getContrastingTextColor } from "@/utils/utils";
import { Image } from "expo-image";
import React, { useMemo, useState } from "react";
import { StyleProp, StyleSheet, TextStyle, ViewStyle } from "react-native";


export type CircleAvatarProps = {
  /**
   * Avatar diameter in pixels.
   * @default 40
   */
  size?: number;
  /**
   * Image URL for the avatar.
   * If provided, the image is shown and initials are used as a loading/error fallback.
   */
  image?: string;
  /**
   * Full name used to render initials fallback (e.g., "Ada Lovelace" -> "AL").
   */
  name?: string;
  /**
   * Background color override. If omitted, uses the theme `surfaceVariant` color.
   */
  backgroundColor?: string;
  /**
   * Optional text style override for the initials.
   */
  textStyle?: StyleProp<TextStyle>;
  /**
   * Optional style override for the container.
   */
  style?: StyleProp<ViewStyle>;
};

// Derive up to 2 initials from a name, e.g. "Ada Lovelace" -> "AL".
const getInitials = (name?: string) => {
  if (!name) return undefined;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return undefined;
  const first = parts[0]?.[0];
  const second = parts[1]?.[0];
  return [first, second].filter(Boolean).join("").toUpperCase();
};

export default function CircleAvatar({
  size = 40,
  image,
  name,
  backgroundColor,
  textStyle,
  style,
}: CircleAvatarProps) {
  const surfaceVariant = useThemeColor("surfaceVariant");
  const [loaded, setLoaded] = useState(false);
  const bg = backgroundColor ?? surfaceVariant;
  const diameter = size;
  const radius = size / 2;

  const containerStyle: ViewStyle = useMemo(
    () => ({
      width: diameter,
      height: diameter,
      borderRadius: radius,
      backgroundColor: bg,
    }),
    [diameter, radius, bg]
  );

  const initials = useMemo(() => getInitials(name) ?? "?", [name]);
  const textColor = useMemo(() => {
    return getContrastingTextColor(bg);
  }, [bg]);

  return (
    <ThemedView
      style={[styles.baseContainer, containerStyle, style]}
      accessibilityRole="image"
      accessibilityLabel={name ? `Avatar for ${name}` : "Avatar"}
    >
      {!!image && (
        <Image
          source={{ uri: image }}
          style={styles.image}
          contentFit="cover"
          transition={150}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
        />
      )}

      {/* Show initials when no image or while loading */}
      {(!image || !loaded) && (
        <ThemedText
          style={[
            styles.baseText,
            { fontSize: size * 0.45, color: textColor },
            textStyle,
          ]}
        >
          {initials}
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  baseContainer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    overflow: "hidden",
  },
  baseText: {
    fontWeight: "500",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
