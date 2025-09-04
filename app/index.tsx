import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/ui/ThemedText";
import { ThemedView } from "@/components/ui/ThemedView";

import CircleAvatar from "@/components/ui/CircleAvatar";
import ThemedButton from "@/components/ui/ThemedButton";
import { themeColors } from "@/hooks/useThemeColor";

export default function HomeScreen() {
  const colors = themeColors();
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Hello World!</ThemedText>

        <CircleAvatar name="John Doe" backgroundColor={colors.secondary} />
      </ThemedView>

      <ThemedButton title="Hi! I'm a button" onPress={() => {}} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
