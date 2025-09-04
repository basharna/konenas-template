import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolView, SymbolViewProps, SymbolWeight } from "expo-symbols";
import { ComponentProps } from "react";
import {
  ColorValue,
  Platform,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

type IconMapping = Record<
  SymbolViewProps["name"],
  ComponentProps<typeof MaterialIcons>["name"]
>;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  "house.fill": "home",
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
} as IconMapping;

const DEFAULT_ANDROID_ICON: ComponentProps<typeof MaterialIcons>["name"] =
  "help-outline";

/**
 * Cross-platform icon component.
 * Uses SF Symbols via `SymbolView` on iOS and Material Icons on Android/Web.
 */
type IconSymbolProps = {
  /**
   * The SF Symbol name. On Android/Web, mapped to a Material Icon if available; otherwise a fallback icon is used.
   * @platform ios, android, web
   * @default none (required)
   */
  name: SymbolViewProps["name"];

  /**
   * The Material Icon name.
   * @platform android, web
   * @default none (required)
   */
  materialName?: ComponentProps<typeof MaterialIcons>["name"];

  /**
   * Determines the symbol variant to use.
   * @default monochrome
   * @platform ios
   */
  type?: SymbolViewProps["type"];

  /**
   * Determines the symbol scale to use.
   * @default unspecified
   * @platform ios
   */
  scale?: SymbolViewProps["scale"];

  /**
   * SF Symbol weight.
   * @default regular
   * @platform ios
   */
  weight?: SymbolWeight;

  /**
   * An array of colors to use when the SymbolType is palette.
   * @default undefined
   * @platform ios
   */
  colors?: SymbolViewProps["colors"];

  /**
   * The size of the symbol.
   * @default 24
   * @platform ios, android, web
   */
  size?: SymbolViewProps["size"];

  /**
   * Determines how the image should be resized to fit its container.
   * @default scaleAspectFit
   * @platform ios
   */
  resizeMode?: SymbolViewProps["resizeMode"];

  /**
   * The animation configuration to apply to the symbol.
   * @default undefined
   * @platform ios
   */
  animationSpec?: SymbolViewProps["animationSpec"];

  /**
   * The color of the icon.
   * @default inherits current color
   * @platform ios, android, web
   */
  color?: ColorValue | undefined;

  /**
   * Optional style. On iOS, affects the `ViewStyle` wrapper; on Android/Web, applied to icon `TextStyle`.
   * @platform ios, android, web
   */
  style?: StyleProp<TextStyle | ViewStyle>;
};

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  materialName,
  size = 24,
  color,
  style,
  weight = "regular",
  colors,
  type,
  scale,
  animationSpec,
  resizeMode,
}: IconSymbolProps) {
  if (Platform.OS === "ios") {
    return (
      <SymbolView
        name={name}
        weight={weight}
        tintColor={color}
        colors={colors}
        type={type}
        scale={scale}
        resizeMode={resizeMode}
        animationSpec={animationSpec}
        size={size}
      />
    );
  }

  const mappedName =
    (MAPPING as Record<string, ComponentProps<typeof MaterialIcons>["name"]>)[
      name
    ] ??
    materialName ??
    DEFAULT_ANDROID_ICON;

  return (
    <MaterialIcons
      name={mappedName}
      color={color}
      size={size}
      style={style as StyleProp<TextStyle>}
    />
  );
}
