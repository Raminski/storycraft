import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { Screen } from "../../components/ui/Screen";

export default function WelcomeScreen() {
  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>STORYCRAFT</Text>
        <Text style={styles.title}>Train the craft behind unforgettable fiction.</Text>
        <Text style={styles.body}>Short, focused exercises for emotion, dialogue, character and observation—with coaching that helps you revise your own work.</Text>
      </View>
      <PrimaryButton label="Get started" onPress={() => router.push("/(auth)/sign-up")} />
      <PrimaryButton label="I already have an account" onPress={() => router.push("/(auth)/sign-in")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { justifyContent: "space-between", paddingVertical: 40 },
  copy: { gap: 16 },
  eyebrow: { fontSize: 13, fontWeight: "800", letterSpacing: 2 },
  title: { fontSize: 40, lineHeight: 46, fontWeight: "800" },
  body: { fontSize: 18, lineHeight: 27, opacity: 0.75 },
});
