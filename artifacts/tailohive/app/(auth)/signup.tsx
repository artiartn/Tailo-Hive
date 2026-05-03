import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USER } from "@/data/mockData";

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referral, setReferral] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
    if (!agreed) {
      Alert.alert("Error", "Please accept the Terms & Conditions");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    await login("mock_token_123", { ...MOCK_USER, name, email });
    setLoading(false);
    router.replace("/(auth)/pet-setup");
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
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join TailoHive and give your pet the best!</Text>

        <View style={styles.form}>
          {[
            { label: "Full Name *", value: name, setter: setName, placeholder: "John Doe", type: "default" as const },
            { label: "Email *", value: email, setter: setEmail, placeholder: "john@example.com", type: "email-address" as const },
            { label: "Phone Number *", value: phone, setter: setPhone, placeholder: "+91 98765 43210", type: "phone-pad" as const },
            { label: "Password *", value: password, setter: setPassword, placeholder: "••••••••", type: "default" as const, secure: true },
            { label: "Confirm Password *", value: confirmPassword, setter: setConfirmPassword, placeholder: "••••••••", type: "default" as const, secure: true },
            { label: "Referral Code (optional)", value: referral, setter: setReferral, placeholder: "FRIEND100", type: "default" as const },
          ].map((field) => (
            <View key={field.label} style={styles.inputGroup}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput
                style={[styles.input, field.label.includes("optional") && { borderStyle: "dashed", borderColor: "#BDBDBD" }]}
                value={field.value}
                onChangeText={field.setter}
                placeholder={field.placeholder}
                placeholderTextColor="#BDBDBD"
                keyboardType={field.type}
                secureTextEntry={field.secure}
                autoCapitalize={field.type === "email-address" ? "none" : "words"}
              />
            </View>
          ))}

          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
              {agreed && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.termsText}>
              I agree to the{" "}
              <Text style={styles.termsLink}>Terms & Conditions</Text>
              {" "}and{" "}
              <Text style={styles.termsLink}>Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.createBtn, loading && { opacity: 0.7 }]}
            onPress={handleSignUp}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.createText}>Create Account</Text>
            )}
          </TouchableOpacity>

          <View style={styles.loginRow}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.replace("/(auth)/login")}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 24, flexGrow: 1 },
  backBtn: { marginBottom: 20 },
  backIcon: { fontSize: 24, color: "#263238" },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A" },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", marginTop: 6, marginBottom: 28 },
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
  termsRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#BDBDBD",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  checkboxActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  checkmark: { color: "#FFFFFF", fontSize: 13, fontFamily: "Nunito_700Bold" },
  termsText: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  termsLink: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  createBtn: {
    backgroundColor: "#FF7043",
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 4,
  },
  createText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  loginRow: { flexDirection: "row", justifyContent: "center", marginTop: 4 },
  loginText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  loginLink: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
});
