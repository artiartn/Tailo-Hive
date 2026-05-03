import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USER } from "@/data/mockData";

export default function OtpScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const displayPhone = phone ? decodeURIComponent(phone) : "";
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendSecs, setResendSecs] = useState(30);
  const refs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (resendSecs <= 0) return;
    const t = setInterval(() => setResendSecs((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [resendSecs]);

  const handleChange = (val: string, idx: number) => {
    if (val.length > 1) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) refs.current[idx + 1]?.focus();
    if (!val && idx > 0) refs.current[idx - 1]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) { Alert.alert("Error", "Enter the complete 6-digit OTP"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    await login("mock_token_123", MOCK_USER);
    setLoading(false);
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.container, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20) }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.emoji}>📱</Text>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>
          {displayPhone
            ? `We sent a 6-digit code to\n${displayPhone}`
            : "Enter the 6-digit code sent to your phone"}
        </Text>

        <View style={styles.otpRow}>
          {otp.map((val, i) => (
            <TextInput
              key={i}
              ref={(r) => { refs.current[i] = r; }}
              style={[styles.otpBox, val && styles.otpBoxFilled]}
              value={val}
              onChangeText={(v) => handleChange(v, i)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              selectTextOnFocus
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.verifyBtn, loading && { opacity: 0.7 }]}
          onPress={handleVerify}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.verifyText}>Verify & Continue</Text>}
        </TouchableOpacity>

        {resendSecs > 0 ? (
          <Text style={styles.resendTimer}>Resend OTP in {resendSecs}s</Text>
        ) : (
          <TouchableOpacity onPress={() => setResendSecs(30)}>
            <Text style={styles.resendBtn}>Resend OTP</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity onPress={() => router.back()} style={{ alignItems: "center", marginTop: 16 }}>
          <Text style={{ fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#757575" }}>
            Change phone number
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  backBtn: { marginBottom: 24 },
  emoji: { fontSize: 44, textAlign: "center" },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A", textAlign: "center", marginTop: 12 },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", marginTop: 8, marginBottom: 36, lineHeight: 22 },
  otpRow: { flexDirection: "row", justifyContent: "center", gap: 10, marginBottom: 32 },
  otpBox: {
    width: 46,
    height: 56,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
    backgroundColor: "#F5F5F5",
    fontFamily: "Nunito_700Bold",
    fontSize: 22,
    color: "#1A1A1A",
    textAlign: "center",
  },
  otpBoxFilled: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  verifyBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  verifyText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  resendTimer: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", marginTop: 20 },
  resendBtn: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043", textAlign: "center", marginTop: 20 },
});
