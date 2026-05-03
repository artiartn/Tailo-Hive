import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Linking, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { logout } = useAuth();
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifOffers, setNotifOffers] = useState(true);
  const [notifCommunity, setNotifCommunity] = useState(false);
  const [notifHealth, setNotifHealth] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const ToggleRow = ({ label, sub, value, onChange }: { label: string; sub?: string; value: boolean; onChange: (v: boolean) => void }) => (
    <View style={styles.toggleRow}>
      <View style={styles.toggleText}>
        <Text style={styles.toggleLabel}>{label}</Text>
        {sub && <Text style={styles.toggleSub}>{sub}</Text>}
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: "#EEEEEE", true: "#FF7043" }} thumbColor="#FFFFFF" />
    </View>
  );

  const LinkRow = ({ icon, label, route, externalUrl, onPress, danger, badge }: {
    icon?: string; label: string; route?: string; externalUrl?: string;
    onPress?: () => void; danger?: boolean; badge?: string;
  }) => (
    <TouchableOpacity
      style={styles.linkRow}
      onPress={() => {
        if (externalUrl) { Linking.openURL(externalUrl).catch(() => Alert.alert("Cannot open link")); return; }
        if (route) { router.push(route as any); return; }
        onPress?.();
      }}
      activeOpacity={0.75}
    >
      <Text style={[styles.linkLabel, danger && { color: "#F44336" }]}>{label}</Text>
      {badge && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      {!danger && <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />}
    </TouchableOpacity>
  );

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        <Section title="Notifications">
          <ToggleRow label="Order Updates" sub="Shipping, delivery alerts" value={notifOrders} onChange={setNotifOrders} />
          <ToggleRow label="Offers & Deals" sub="Flash sales, coupons" value={notifOffers} onChange={setNotifOffers} />
          <ToggleRow label="Community" sub="Likes, comments, mentions" value={notifCommunity} onChange={setNotifCommunity} />
          <ToggleRow label="Pet Health Reminders" sub="Vaccines, appointments" value={notifHealth} onChange={setNotifHealth} />
        </Section>

        <Section title="Appearance">
          <ToggleRow label="Dark Mode" sub="Easier on the eyes at night" value={darkMode} onChange={setDarkMode} />
        </Section>

        <Section title="Account">
          <LinkRow label="Edit Profile" route="/edit-profile" />
          <LinkRow label="Change Password" onPress={() => Alert.alert("Change Password", "We'll send a password reset link to your email", [{ text: "Send Link" }, { text: "Cancel", style: "cancel" }])} />
          <LinkRow label="Linked Accounts" onPress={() => Alert.alert("Linked Accounts", "Google · Phone ✓\nApple · Not linked")} />
          <LinkRow label="Delete Account" danger onPress={() => Alert.alert("Delete Account", "This action is permanent and cannot be undone. All your data will be erased.", [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive" }])} />
        </Section>

        <Section title="Privacy & Data">
          <ToggleRow label="Analytics" sub="Help us improve the app" value={analytics} onChange={setAnalytics} />
          <LinkRow label="Privacy Policy" externalUrl="https://tailohive.app/privacy" />
          <LinkRow label="Terms of Service" externalUrl="https://tailohive.app/terms" />
          <LinkRow label="Data & Permissions" onPress={() => Alert.alert("Data & Permissions", "Location: Allowed\nCamera: Allowed\nNotifications: Allowed")} />
        </Section>

        <Section title="App">
          <LinkRow label="Rate TailoHive" badge="⭐ 4.8" externalUrl="https://tailohive.app/review" />
          <LinkRow label="Share App" onPress={async () => {
            try {
              const { Share } = await import("react-native");
              await Share.share({ message: "Check out TailoHive — India's best pet care app! 🐾 https://tailohive.app" });
            } catch { Alert.alert("Share TailoHive", "https://tailohive.app"); }
          }} />
          <LinkRow label="About TailoHive" onPress={() => Alert.alert("TailoHive v1.0.0", "Built with ❤️ for pet lovers\n© 2026 TailoHive Inc.")} />
        </Section>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => Alert.alert("Log Out", "Are you sure you want to log out?", [
            { text: "Cancel", style: "cancel" },
            { text: "Log Out", style: "destructive", onPress: async () => { await logout(); router.replace("/(auth)/login"); } },
          ])}
        >
          <Ionicons name="log-out-outline" size={20} color="#F44336" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  section: { marginTop: 16, paddingHorizontal: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 12, color: "#757575", textTransform: "uppercase", letterSpacing: 0.6, marginBottom: 8, paddingLeft: 4 },
  sectionCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden" },
  toggleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  toggleText: { flex: 1 },
  toggleLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  toggleSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", marginTop: 2 },
  linkRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F5F5F5", gap: 8 },
  linkLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A", flex: 1 },
  badge: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 },
  badgeText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, margin: 16, marginTop: 8, backgroundColor: "#FFFFFF", borderRadius: 14, paddingVertical: 14, borderWidth: 1.5, borderColor: "#FFCDD2" },
  logoutText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#F44336" },
});
