import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { Screen } from "../../components/ui/Screen";
import { getSupabase, isSupabaseConfigured } from "../../lib/supabase";

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function signUp() {
    if (!isSupabaseConfigured()) {
      Alert.alert(
        "Sign-up unavailable",
        "Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to create an account, or continue in demo mode from the home tabs.",
      );
      return;
    }

    setLoading(true);
    try {
      const { error } = await getSupabase().auth.signUp({
        email: email.trim(),
        password,
      });
      if (error) {
        Alert.alert("Could not create account", error.message);
        return;
      }
      Alert.alert("Check your email", "Confirm your account, then return to Storycraft.");
      router.replace("/(auth)/sign-in");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Sign-up failed.";
      Alert.alert("Could not create account", message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Text style={styles.title}>Create your account</Text>
      {!isSupabaseConfigured() ? (
        <Text style={styles.notice}>
          Demo mode is active. Configure Supabase environment variables to enable sign-up.
        </Text>
      ) : null}
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        secureTextEntry
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <PrimaryButton
        label="Create account"
        onPress={signUp}
        loading={loading}
        disabled={!email || password.length < 8}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, fontWeight: "800", marginBottom: 10 },
  notice: { fontSize: 15, lineHeight: 22, opacity: 0.75, marginBottom: 8 },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 16,
  },
});
