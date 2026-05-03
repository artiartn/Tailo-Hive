import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Clipboard, Linking, Platform, ScrollView, Share, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const REFERRAL_CODE = "RAHUL2025";
const SHARE_MSG = `Join TailoHive — India's best pet care app! 🐾\nUse my code ${REFERRAL_CODE} for ₹100 off your first order.\nDownload: https://tailohive.app`;

export default function ReferScreen() {
  const insets = useSafeAreaInsets();
  const [copied, setCopied] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const handleCopy = () => {
    Clipboard.setString(REFERRAL_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsApp = () => {
    const url = `whatsapp://send?text=${encodeURIComponent(SHARE_MSG)}`;
    Linking.canOpenURL(url).then((can) => {
      if (can) Linking.openURL(url);
      else Alert.alert("WhatsApp not installed", "Share via another method");
    });
  };

  const handleEmail = () => {
    const url = `mailto:?subject=Join TailoHive!&body=${encodeURIComponent(SHARE_MSG)}`;
    Linking.canOpenURL(url).then((can) => {
      if (can) Linking.openURL(url);
      else Alert.alert("Email", SHARE_MSG);
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({ message: SHARE_MSG, title: "Join TailoHive!" });
    } catch {
      Alert.alert("Share", SHARE_MSG);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Refer & Earn</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <LinearGradient colors={["#FF7043", "#FF8A65"]} style={styles.heroCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
          <Text style={styles.heroEmoji}>🎁</Text>
          <Text style={styles.heroTitle}>Invite Friends,{"\n"}Earn ₹100 Each!</Text>
          <Text style={styles.heroSub}>For every friend who places their first order,{"\n"}you both get ₹100 wallet credit!</Text>
        </LinearGradient>

        {/* Referral code */}
        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>Your Referral Code</Text>
          <View style={styles.codeRow}>
            <Text style={styles.code}>{REFERRAL_CODE}</Text>
            <TouchableOpacity style={[styles.copyBtn, copied && { backgroundColor: "#E8F5E9", borderColor: "#4CAF50" }]} onPress={handleCopy}>
              <Ionicons name={copied ? "checkmark" : "copy-outline"} size={16} color={copied ? "#4CAF50" : "#FF7043"} />
              <Text style={[styles.copyText, copied && { color: "#4CAF50" }]}>{copied ? "Copied!" : "Copy"}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.shareTitle}>Share via</Text>
          <View style={styles.shareRow}>
            {[
              { icon: "logo-whatsapp", label: "WhatsApp", color: "#25D366", onPress: handleWhatsApp },
              { icon: "mail-outline", label: "Email", color: "#EA4335", onPress: handleEmail },
              { icon: "share-social-outline", label: "More", color: "#263238", onPress: handleShare },
            ].map((s) => (
              <TouchableOpacity key={s.label} style={styles.shareBtn} onPress={s.onPress} activeOpacity={0.8}>
                <View style={[styles.shareIcon, { backgroundColor: s.color + "18" }]}>
                  <Ionicons name={s.icon as any} size={24} color={s.color} />
                </View>
                <Text style={styles.shareLabel}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.bigShareBtn} onPress={handleShare}>
            <Ionicons name="share-outline" size={18} color="#FFFFFF" />
            <Text style={styles.bigShareText}>Share Invite Link</Text>
          </TouchableOpacity>
        </View>

        {/* How it works */}
        <View style={styles.howCard}>
          <Text style={styles.howTitle}>How it Works</Text>
          {[
            { step: "1", label: "Share your code", desc: "Send your unique code to friends via WhatsApp, email, or any app" },
            { step: "2", label: "They join & order", desc: "Friend signs up and places their first order using your code" },
            { step: "3", label: "Both earn ₹100", desc: "Wallet credit is added instantly to both accounts!" },
          ].map((s) => (
            <View key={s.step} style={styles.howStep}>
              <View style={styles.stepNum}>
                <Text style={styles.stepNumText}>{s.step}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.stepLabel}>{s.label}</Text>
                <Text style={styles.stepDesc}>{s.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Invited</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Joined</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>₹200</Text>
            <Text style={styles.statLabel}>Earned</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  heroCard: { margin: 16, borderRadius: 24, padding: 24, gap: 8, alignItems: "center" },
  heroEmoji: { fontSize: 64 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 26, color: "#FFFFFF", textAlign: "center" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "rgba(255,255,255,0.9)", textAlign: "center", lineHeight: 20 },
  codeCard: { backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 20, padding: 16, gap: 12, marginBottom: 12 },
  codeLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", textTransform: "uppercase", letterSpacing: 0.8 },
  codeRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FFF3F0", borderRadius: 14, padding: 14 },
  code: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FF7043", letterSpacing: 2 },
  copyBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#FFFFFF", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: "#FF7043" },
  copyText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  shareTitle: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  shareRow: { flexDirection: "row", justifyContent: "space-around" },
  shareBtn: { alignItems: "center", gap: 6 },
  shareIcon: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center" },
  shareLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  bigShareBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 4 },
  bigShareText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  howCard: { backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 20, padding: 16, gap: 14, marginBottom: 12 },
  howTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A" },
  howStep: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  stepNum: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
  stepNumText: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#FFFFFF" },
  stepLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  stepDesc: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2, lineHeight: 19 },
  statsCard: { backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 20, padding: 16, flexDirection: "row", justifyContent: "space-around", alignItems: "center" },
  stat: { alignItems: "center", gap: 4 },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#FF7043" },
  statLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  statDivider: { width: 1, height: 40, backgroundColor: "#EEEEEE" },
});
