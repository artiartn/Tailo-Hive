import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20) }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>

        {sent ? (
          <View style={styles.successState}>
            <Text style={styles.successEmoji}>📬</Text>
            <Text style={styles.title}>Check Your Inbox</Text>
            <Text style={styles.subtitle}>We've sent a password reset link to{"\n"}<Text style={{ color: "#FF7043", fontFamily: "Nunito_700Bold" }}>{email}</Text>{"\n\n"}Click the link in the email to reset your password.</Text>
            <TouchableOpacity style={styles.btn} onPress={() => router.push("/(auth)/login")}>
              <Text style={styles.btnText}>Back to Login</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSent(false)} style={{ marginTop: 12 }}>
              <Text style={styles.resendText}>Resend email</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.emoji}>🔑</Text>
            <Text style={styles.title}>Reset Password</Text>
            <Text style={styles.subtitle}>
              Enter your registered email and we'll send you a secure link to reset your password.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor="#BDBDBD"
                keyboardType="email-address"
                autoCapitalize="none"
                autoFocus
              />
            </View>

            <TouchableOpacity
              style={[styles.btn, (!email.trim() || loading) && { opacity: 0.5 }]}
              disabled={!email.trim() || loading}
              onPress={handleSend}
              activeOpacity={0.85}
            >
              {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.btnText}>Send Reset Link</Text>}
            </TouchableOpacity>

            <TouchableOpacity style={styles.loginLink} onPress={() => router.back()}>
              <Text style={styles.loginLinkText}>Back to Login</Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  backBtn: { marginBottom: 28, width: 40 },
  successState: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  successEmoji: { fontSize: 72, marginBottom: 8 },
  emoji: { fontSize: 56, textAlign: "center", marginBottom: 16 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A", textAlign: "center" },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", lineHeight: 22, marginTop: 8, marginBottom: 28 },
  inputGroup: { gap: 6, marginBottom: 16 },
  label: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  input: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "#1A1A1A",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  btn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  btnText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  loginLink: { alignItems: "center", marginTop: 16 },
  loginLinkText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#FF7043" },
  resendText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
});
