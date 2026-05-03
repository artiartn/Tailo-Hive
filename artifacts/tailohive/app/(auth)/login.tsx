import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USER } from "@/data/mockData";

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert("Error", "Please fill in all fields"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    await login("mock_token_123", MOCK_USER);
    setLoading(false);
    router.replace("/(tabs)");
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail) { Alert.alert("Enter your email address"); return; }
    setForgotLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setForgotLoading(false);
    setForgotSent(true);
  };

  const handleSocialLogin = (provider: string) => {
    if (provider === "Phone") {
      router.push("/(auth)/otp" as any);
      return;
    }
    Alert.alert(`${provider} Sign In`, `Continue with ${provider} in a real app. For demo purposes, logging in with your mock account.`, [
      { text: "Cancel", style: "cancel" },
      { text: "Continue", onPress: async () => {
        setLoading(true);
        await new Promise((r) => setTimeout(r, 800));
        await login("mock_token_123", MOCK_USER);
        setLoading(false);
        router.replace("/(tabs)");
      }},
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 24) },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Logo */}
        <View style={styles.header}>
          <Text style={styles.paw}>🐾</Text>
          <Text style={styles.brand}>TailoHive</Text>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.welcomeSub}>Your pets missed you</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="your@email.com"
              placeholderTextColor="#BDBDBD"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, { flex: 1, marginBottom: 0 }]}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#BDBDBD"
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#757575" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.forgotBtn} onPress={() => { setShowForgot(true); setForgotSent(false); setForgotEmail(""); }}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginBtn, loading && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.loginText}>Log In</Text>}
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialRow}>
            {[
              { icon: "logo-google", label: "Google", emoji: "🇬" },
              { icon: "logo-apple", label: "Apple", emoji: "🍎" },
              { icon: "call-outline", label: "Phone", emoji: "📱" },
            ].map((s) => (
              <TouchableOpacity key={s.label} style={styles.socialBtn} activeOpacity={0.75} onPress={() => handleSocialLogin(s.label)}>
                <Ionicons name={s.icon as any} size={18} color="#263238" />
                <Text style={styles.socialText}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Forgot Password Modal */}
      <Modal visible={showForgot} animationType="slide" transparent onRequestClose={() => setShowForgot(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowForgot(false)} />
        <View style={[styles.forgotSheet, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 16 }]}>
          <View style={styles.sheetHandle} />
          {forgotSent ? (
            <View style={{ alignItems: "center", gap: 12, paddingVertical: 16 }}>
              <Text style={{ fontSize: 56 }}>📬</Text>
              <Text style={styles.sheetTitle}>Check Your Inbox</Text>
              <Text style={styles.sheetSub}>We sent a reset link to{"\n"}{forgotEmail}</Text>
              <TouchableOpacity style={styles.loginBtn} onPress={() => setShowForgot(false)}>
                <Text style={styles.loginText}>Done</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.sheetTitle}>Reset Password</Text>
              <Text style={styles.sheetSub}>Enter your registered email and we'll send you a password reset link.</Text>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  value={forgotEmail}
                  onChangeText={setForgotEmail}
                  placeholder="your@email.com"
                  placeholderTextColor="#BDBDBD"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoFocus
                />
              </View>
              <TouchableOpacity style={[styles.loginBtn, forgotLoading && { opacity: 0.6 }]} onPress={handleForgotPassword} disabled={forgotLoading}>
                {forgotLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.loginText}>Send Reset Link</Text>}
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setShowForgot(false)} style={{ alignItems: "center", marginTop: 8 }}>
                <Text style={styles.forgotText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, flexGrow: 1 },
  header: { alignItems: "center", marginBottom: 32 },
  paw: { fontSize: 40, marginBottom: 8 },
  brand: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#FF7043" },
  welcome: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A", marginTop: 16 },
  welcomeSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", marginTop: 4 },
  form: { gap: 16 },
  inputGroup: { gap: 6 },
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
  inputRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  eyeBtn: { padding: 14, backgroundColor: "#F5F5F5", borderRadius: 12 },
  forgotBtn: { alignSelf: "flex-end" },
  forgotText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#FF7043" },
  loginBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 16, alignItems: "center", marginTop: 4 },
  loginBtnDisabled: { opacity: 0.7 },
  loginText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 4 },
  divider: { flex: 1, height: 1, backgroundColor: "#EEEEEE" },
  dividerText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  socialRow: { flexDirection: "row", gap: 12 },
  socialBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderWidth: 1.5, borderColor: "#E0E0E0", borderRadius: 12, paddingVertical: 12, backgroundColor: "#FAFAFA" },
  socialText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  signupRow: { flexDirection: "row", justifyContent: "center", marginTop: 8 },
  signupText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  signupLink: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  modalOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  forgotSheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, paddingHorizontal: 24, gap: 14 },
  sheetHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 8 },
  sheetTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", textAlign: "center" },
  sheetSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", lineHeight: 22, marginBottom: 8 },
});
