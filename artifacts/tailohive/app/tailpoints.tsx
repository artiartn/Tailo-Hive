import { router } from "expo-router";
import React from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USER } from "@/data/mockData";

const TRANSACTIONS = [
  { id: "t1", type: "earn" as const, amount: 150, description: "Order #TH-2024-001234", created_at: "Jan 15, 2024" },
  { id: "t2", type: "earn" as const, amount: 50, description: "Product review reward", created_at: "Jan 12, 2024" },
  { id: "t3", type: "redeem" as const, amount: -200, description: "Redeemed for discount", created_at: "Jan 10, 2024" },
  { id: "t4", type: "earn" as const, amount: 1597, description: "Order #TH-2024-001198", created_at: "Jan 5, 2024" },
  { id: "t5", type: "earn" as const, amount: 100, description: "Referral bonus", created_at: "Dec 28, 2023" },
];

export default function TailPointsScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const displayUser = user ?? MOCK_USER;
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const balance = displayUser.tail_points ?? 2850;
  const tier = displayUser.tier ?? "Gold";
  const nextTierPts = tier === "Silver" ? 500 : tier === "Gold" ? 1000 : 0;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>TailPoints</Text>
      </View>

      <FlatList
        data={TRANSACTIONS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Hero card */}
            <View style={styles.heroCard}>
              <View style={styles.tierBadge}>
                <Text style={styles.tierText}>⭐ {tier}</Text>
              </View>
              <Text style={styles.balanceNum}>{balance.toLocaleString()}</Text>
              <Text style={styles.balanceLabel}>TailPoints</Text>
              {nextTierPts > 0 && (
                <>
                  <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${Math.min((balance % 2000) / 20, 100)}%` }]} />
                  </View>
                  <Text style={styles.nextTierText}>{nextTierPts} pts to Platinum</Text>
                </>
              )}
              <TouchableOpacity style={styles.redeemBtn}>
                <Text style={styles.redeemText}>Redeem Points</Text>
              </TouchableOpacity>
            </View>

            {/* How to earn */}
            <View style={styles.earnCard}>
              <Text style={styles.earnTitle}>How to Earn</Text>
              {[
                { icon: "bag", label: "Every order", pts: "150 pts" },
                { icon: "star", label: "Write a review", pts: "50 pts" },
                { icon: "people", label: "Refer a friend", pts: "100 pts" },
              ].map((e) => (
                <View key={e.label} style={styles.earnRow}>
                  <View style={styles.earnIcon}>
                    <Ionicons name={e.icon as any} size={16} color="#FF7043" />
                  </View>
                  <Text style={styles.earnLabel}>{e.label}</Text>
                  <Text style={styles.earnPts}>{e.pts}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Transaction History</Text>
          </>
        }
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.txRow}>
            <View style={[styles.txIcon, { backgroundColor: item.type === "earn" ? "#E8F5E9" : "#FFF3F0" }]}>
              <Ionicons name={item.type === "earn" ? "trending-up" : "trending-down"} size={16} color={item.type === "earn" ? "#4CAF50" : "#FF7043"} />
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txDesc}>{item.description}</Text>
              <Text style={styles.txDate}>{item.created_at}</Text>
            </View>
            <Text style={[styles.txAmount, { color: item.type === "earn" ? "#4CAF50" : "#FF7043" }]}>
              {item.type === "earn" ? "+" : ""}{item.amount} pts
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  list: { padding: 16, gap: 10 },
  heroCard: { backgroundColor: "#263238", borderRadius: 20, padding: 24, alignItems: "center", marginBottom: 12 },
  tierBadge: { backgroundColor: "#FFD700", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 12 },
  tierText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  balanceNum: { fontFamily: "Fraunces_700Bold", fontSize: 48, color: "#FFFFFF" },
  balanceLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  progressBg: { width: "100%", height: 6, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 3, marginTop: 16, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#FF7043", borderRadius: 3 },
  nextTierText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 6 },
  redeemBtn: { marginTop: 16, backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12 },
  redeemText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  earnCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginBottom: 16, gap: 10 },
  earnTitle: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", marginBottom: 4 },
  earnRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  earnIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  earnLabel: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A" },
  earnPts: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 8 },
  txRow: { backgroundColor: "#FFFFFF", borderRadius: 14, flexDirection: "row", alignItems: "center", padding: 12, gap: 10 },
  txIcon: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  txInfo: { flex: 1 },
  txDesc: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A" },
  txDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  txAmount: { fontFamily: "Nunito_700Bold", fontSize: 14 },
});
