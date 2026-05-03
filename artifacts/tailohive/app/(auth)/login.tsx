import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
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
  const [forgotPhone, setForgotPhone] = useState("");
  const [forgotMethod, setForgotMethod] = useState<"email" | "phone">("email");
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    await login("mock_token_123", MOCK_USER);
    setLoading(false);
    router.replace("/(tabs)");
  };

  const handleSocialLogin = async (provider: "Google" | "Apple") => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    await login("mock_token_123", MOCK_USER);
    setLoading(false);
    router.replace("/(tabs)");
  };

  const handleSendOtp = () => {
    if (!phoneNumber.trim() || phoneNumber.trim().length < 10) return;
    setShowPhoneModal(false);
    router.push(`/(auth)/otp?phone=${encodeURIComponent(phoneNumber.trim())}` as any);
  };

  const handleForgotSend = async () => {
    const val = forgotMethod === "email" ? forgotEmail : forgotPhone;
    if (!val.trim()) return;
    setForgotLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setForgotLoading(false);
    setForgotSent(true);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 16), paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.paw}>🐾</Text>
          <Text style={styles.brand}>TailoHive</Text>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.welcomeSub}>Your pets missed you</Text>
        </View>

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

          <TouchableOpacity style={styles.forgotBtn} onPress={() => { setShowForgot(true); setForgotSent(false); setForgotEmail(""); setForgotPhone(""); }}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.loginBtn, (!email || !password || loading) && styles.loginBtnDisabled]}
            onPress={handleLogin}
            disabled={!email || !password || loading}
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
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75} onPress={() => handleSocialLogin("Google")}>
              <Ionicons name="logo-google" size={18} color="#DB4437" />
              <Text style={styles.socialText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75} onPress={() => handleSocialLogin("Apple")}>
              <Ionicons name="logo-apple" size={18} color="#000000" />
              <Text style={styles.socialText}>Apple</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.75} onPress={() => setShowPhoneModal(true)}>
              <Ionicons name="call-outline" size={18} color="#4CAF50" />
              <Text style={styles.socialText}>Phone</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push("/(auth)/signup")}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Phone Number Modal */}
      <Modal visible={showPhoneModal} animationType="slide" transparent onRequestClose={() => setShowPhoneModal(false)}>
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setShowPhoneModal(false)} />
        <View style={[styles.sheet, { paddingBottom: Platform.OS === "web" ? 24 : insets.bottom + 16 }]}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Enter Mobile Number</Text>
          <Text style={styles.sheetSub}>We'll send a 6-digit OTP to verify your number</Text>
          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>🇮🇳 +91</Text>
            </View>
            <TextInput
              style={[styles.input, styles.phoneInput]}
              value={phoneNumber}
              onChangeText={(v) => setPhoneNumber(v.replace(/\D/g, ""))}
              placeholder="98765 43210"
              placeholderTextColor="#BDBDBD"
              keyboardType="phone-pad"
              maxLength={10}
              autoFocus
            />
          </View>
          <TouchableOpacity
            style={[styles.loginBtn, (phoneNumber.trim().length < 10) && styles.loginBtnDisabled]}
            onPress={handleSendOtp}
            disabled={phoneNumber.trim().length < 10}
          >
            <Text style={styles.loginText}>Send OTP →</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowPhoneModal(false)} style={{ alignItems: "center", marginTop: 8 }}>
            <Text style={styles.forgotText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* Forgot Password Modal */}
      <Modal visible={showForgot} animationType="slide" transparent onRequestClose={() => setShowForgot(false)}>
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setShowForgot(false)} />
        <View style={[styles.sheet, { paddingBottom: Platform.OS === "web" ? 24 : insets.bottom + 16 }]}>
          <View style={styles.sheetHandle} />
          {forgotSent ? (
            <View style={{ alignItems: "center", gap: 12, paddingVertical: 12 }}>
              <Text style={{ fontSize: 56 }}>{forgotMethod === "email" ? "📬" : "📱"}</Text>
              <Text style={styles.sheetTitle}>{forgotMethod === "email" ? "Check Your Inbox" : "OTP Sent!"}</Text>
              <Text style={styles.sheetSub}>
                {forgotMethod === "email"
                  ? `We sent a reset link to\n${forgotEmail}`
                  : `We sent an OTP to\n+91 ${forgotPhone}`}
              </Text>
              {forgotMethod === "phone" && (
                <TouchableOpacity
                  style={styles.loginBtn}
                  onPress={() => { setShowForgot(false); router.push(`/(auth)/otp?phone=${encodeURIComponent("+91 " + forgotPhone)}` as any); }}
                >
                  <Text style={styles.loginText}>Enter OTP →</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity style={forgotMethod === "phone" ? {} : styles.loginBtn} onPress={() => setShowForgot(false)}>
                <Text style={forgotMethod === "phone" ? styles.forgotText : styles.loginText}>
                  {forgotMethod === "phone" ? "Close" : "Done"}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.sheetTitle}>Reset Password</Text>

              {/* Method tabs */}
              <View style={styles.methodTabs}>
                <TouchableOpacity
                  style={[styles.methodTab, forgotMethod === "email" && styles.methodTabActive]}
                  onPress={() => setForgotMethod("email")}
                >
                  <Ionicons name="mail-outline" size={16} color={forgotMethod === "email" ? "#FF7043" : "#757575"} />
                  <Text style={[styles.methodTabText, forgotMethod === "email" && { color: "#FF7043" }]}>Email</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.methodTab, forgotMethod === "phone" && styles.methodTabActive]}
                  onPress={() => setForgotMethod("phone")}
                >
                  <Ionicons name="call-outline" size={16} color={forgotMethod === "phone" ? "#FF7043" : "#757575"} />
                  <Text style={[styles.methodTabText, forgotMethod === "phone" && { color: "#FF7043" }]}>Mobile</Text>
                </TouchableOpacity>
              </View>

              {forgotMethod === "email" ? (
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
              ) : (
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Mobile Number</Text>
                  <View style={styles.phoneRow}>
                    <View style={styles.countryCode}>
                      <Text style={styles.countryCodeText}>🇮🇳 +91</Text>
                    </View>
                    <TextInput
                      style={[styles.input, styles.phoneInput]}
                      value={forgotPhone}
                      onChangeText={(v) => setForgotPhone(v.replace(/\D/g, ""))}
                      placeholder="98765 43210"
                      placeholderTextColor="#BDBDBD"
                      keyboardType="phone-pad"
                      maxLength={10}
                      autoFocus
                    />
                  </View>
                </View>
              )}

              <TouchableOpacity
                style={[styles.loginBtn, forgotLoading && { opacity: 0.6 }]}
                onPress={handleForgotSend}
                disabled={forgotLoading}
              >
                {forgotLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.loginText}>
                    {forgotMethod === "email" ? "Send Reset Link" : "Send OTP"}
                  </Text>
                )}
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
  loginBtnDisabled: { opacity: 0.5 },
  loginText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  dividerRow: { flexDirection: "row", alignItems: "center", gap: 12, marginVertical: 4 },
  divider: { flex: 1, height: 1, backgroundColor: "#EEEEEE" },
  dividerText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  socialRow: { flexDirection: "row", gap: 10 },
  socialBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderWidth: 1.5, borderColor: "#E0E0E0", borderRadius: 12, paddingVertical: 12, backgroundColor: "#FAFAFA" },
  socialText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  signupRow: { flexDirection: "row", justifyContent: "center", marginTop: 8 },
  signupText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  signupLink: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  sheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, paddingHorizontal: 24, gap: 14 },
  sheetHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 8 },
  sheetTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", textAlign: "center" },
  sheetSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", lineHeight: 22 },
  methodTabs: { flexDirection: "row", backgroundColor: "#F5F5F5", borderRadius: 12, padding: 4, gap: 4 },
  methodTab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 10 },
  methodTabActive: { backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  methodTabText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  phoneRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  countryCode: { backgroundColor: "#F5F5F5", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14 },
  countryCodeText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  phoneInput: { flex: 1, marginBottom: 0 },
});
