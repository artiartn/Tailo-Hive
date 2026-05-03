import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifOffers, setNotifOffers] = useState(true);
  const [notifCommunity, setNotifCommunity] = useState(false);
  const [notifHealth, setNotifHealth] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  function ToggleRow({ label, sub, value, onChange }: { label: string; sub?: string; value: boolean; onChange: (v: boolean) => void }) {
    return (
      <View style={styles.toggleRow}>
        <View style={styles.toggleText}>
          <Text style={styles.toggleLabel}>{label}</Text>
          {sub && <Text style={styles.toggleSub}>{sub}</Text>}
        </View>
        <Switch
          value={value}
          onValueChange={onChange}
          trackColor={{ false: "#EEEEEE", true: "#FF7043" }}
          thumbColor="#FFFFFF"
        />
      </View>
    );
  }

  function LinkRow({ icon, label, onPress, danger }: { icon: string; label: string; onPress?: () => void; danger?: boolean }) {
    return (
      <TouchableOpacity style={styles.linkRow} onPress={onPress} activeOpacity={0.75}>
        <Text style={[styles.linkLabel, danger && { color: "#F44336" }]}>{label}</Text>
        {!danger && <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />}
      </TouchableOpacity>
    );
  }

  function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionCard}>{children}</View>
      </View>
    );
  }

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

        <Section title="Privacy & Data">
          <ToggleRow label="Analytics" sub="Help us improve the app" value={analytics} onChange={setAnalytics} />
          <LinkRow icon="document-text-outline" label="Privacy Policy" />
          <LinkRow icon="document-outline" label="Terms of Service" />
          <LinkRow icon="shield-outline" label="Data & Permissions" />
        </Section>

        <Section title="Account">
          <LinkRow icon="key-outline" label="Change Password" />
          <LinkRow icon="log-out-outline" label="Delete Account" danger />
        </Section>

        <View style={styles.appInfo}>
          <Text style={styles.appVersion}>TailoHive v1.0.0</Text>
          <Text style={styles.appBuild}>Build 2024.01</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  section: { paddingHorizontal: 16, marginTop: 16 },
  sectionTitle: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8, marginLeft: 4 },
  sectionCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden" },
  toggleRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  toggleText: { flex: 1 },
  toggleLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  toggleSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  linkRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  linkLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  appInfo: { alignItems: "center", marginTop: 24, gap: 4 },
  appVersion: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  appBuild: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD" },
});
