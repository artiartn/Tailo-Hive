import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const COUPONS = [
  { id: "c1", code: "WELCOME100", discount_type: "fixed" as const, discount_value: 100, min_order: 499, expires_at: "Feb 28, 2024", status: "available" as const, title: "Welcome Discount", description: "₹100 off on your first order" },
  { id: "c2", code: "PETFOOD20", discount_type: "pct" as const, discount_value: 20, min_order: 699, expires_at: "Mar 15, 2024", status: "available" as const, title: "20% off Pet Food", description: "Valid on all pet food purchases" },
  { id: "c3", code: "GROOMING50", discount_type: "fixed" as const, discount_value: 50, min_order: 299, expires_at: "Jan 31, 2024", status: "available" as const, title: "Grooming Special", description: "₹50 off on grooming products" },
  { id: "c4", code: "SAVE15", discount_type: "pct" as const, discount_value: 15, min_order: 599, expires_at: "Jan 5, 2024", status: "expired" as const, title: "Save 15%", description: "15% off sitewide" },
];

const TABS = ["Available", "Used", "Expired"];

export default function CouponsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState(0);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = COUPONS.filter((c) => {
    const s = c.status as string;
    if (activeTab === 0) return s === "available";
    if (activeTab === 1) return s === "used";
    return s === "expired";
  });

  const copyCode = (code: string) => {
    Alert.alert("Copied!", `Code "${code}" copied to clipboard`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Coupons & Offers</Text>
      </View>

      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>🏷️</Text>
            <Text style={styles.emptyText}>No coupons here</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.couponCard, item.status !== "available" && styles.couponInactive]}>
            <View style={styles.couponLeft}>
              <Text style={[styles.discountValue, item.status !== "available" && { color: "#BDBDBD" }]}>
                {item.discount_type === "pct" ? `${item.discount_value}%` : `₹${item.discount_value}`}
              </Text>
              <Text style={styles.couponTitle}>{item.title}</Text>
              <Text style={styles.couponDesc}>{item.description}</Text>
              <Text style={styles.minOrder}>Min order ₹{item.min_order}</Text>
              <Text style={[styles.expiry, item.status === "expired" && { color: "#F44336" }]}>
                {item.status === "expired" ? "Expired" : `Valid till ${item.expires_at}`}
              </Text>
            </View>
            <View style={styles.couponDivider} />
            <View style={styles.couponRight}>
              <Text style={[styles.code, item.status !== "available" && { color: "#BDBDBD" }]}>{item.code}</Text>
              {item.status === "available" && (
                <TouchableOpacity style={styles.copyBtn} onPress={() => copyCode(item.code)}>
                  <Text style={styles.copyText}>Copy</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  tabs: { flexDirection: "row", backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", position: "relative" },
  tabActive: {},
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  tabTextActive: { color: "#FF7043" },
  tabIndicator: { position: "absolute", bottom: 0, left: 16, right: 16, height: 2.5, backgroundColor: "#FF7043", borderRadius: 2 },
  list: { padding: 16, gap: 12 },
  empty: { alignItems: "center", paddingTop: 60, gap: 8 },
  emptyText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" },
  couponCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FF7043",
    borderStyle: "dashed",
    flexDirection: "row",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  couponInactive: { borderColor: "#EEEEEE" },
  couponLeft: { flex: 1, padding: 14, gap: 3 },
  discountValue: { fontFamily: "Fraunces_700Bold", fontSize: 26, color: "#FF7043" },
  couponTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  couponDesc: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  minOrder: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  expiry: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", marginTop: 2 },
  couponDivider: { width: 1.5, backgroundColor: "#EEEEEE", marginVertical: 12 },
  couponRight: { width: 90, alignItems: "center", justifyContent: "center", gap: 8, padding: 10 },
  code: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238", textAlign: "center" },
  copyBtn: { backgroundColor: "#FF7043", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  copyText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
