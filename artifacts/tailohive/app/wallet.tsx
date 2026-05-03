import { router } from "expo-router";
import React from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const TRANSACTIONS = [
  { id: "t1", type: "credit", label: "Order Refund", amount: 499, date: "May 1, 2026", icon: "arrow-down-circle-outline", color: "#4CAF50" },
  { id: "t2", type: "debit", label: "Order #TH23421", amount: 1299, date: "Apr 28, 2026", icon: "arrow-up-circle-outline", color: "#F44336" },
  { id: "t3", type: "credit", label: "Cashback Earned", amount: 50, date: "Apr 25, 2026", icon: "arrow-down-circle-outline", color: "#4CAF50" },
  { id: "t4", type: "debit", label: "Order #TH23389", amount: 799, date: "Apr 20, 2026", icon: "arrow-up-circle-outline", color: "#F44336" },
  { id: "t5", type: "credit", label: "Referral Bonus", amount: 100, date: "Apr 15, 2026", icon: "gift-outline", color: "#FF7043" },
  { id: "t6", type: "credit", label: "Added Money", amount: 500, date: "Apr 10, 2026", icon: "add-circle-outline", color: "#4CAF50" },
];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const balance = 849;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>TailoHive Wallet</Text>
      </View>

      <FlatList
        data={TRANSACTIONS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
        ListHeaderComponent={
          <>
            {/* Balance card */}
            <LinearGradient colors={["#FF7043", "#E64A19"]} style={styles.balanceCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>₹{balance}.00</Text>
              <View style={styles.balanceActions}>
                <TouchableOpacity style={styles.balanceBtn}>
                  <Ionicons name="add-circle-outline" size={18} color="#FF7043" />
                  <Text style={styles.balanceBtnText}>Add Money</Text>
                </TouchableOpacity>
                <View style={styles.balanceDivider} />
                <TouchableOpacity style={styles.balanceBtn}>
                  <Ionicons name="arrow-up-circle-outline" size={18} color="#FF7043" />
                  <Text style={styles.balanceBtnText}>Withdraw</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>

            {/* Quick add amounts */}
            <View style={styles.quickAddRow}>
              {[100, 200, 500, 1000].map((amt) => (
                <TouchableOpacity key={amt} style={styles.quickAddBtn}>
                  <Text style={styles.quickAddText}>+₹{amt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Perks */}
            <View style={styles.perksCard}>
              {[
                { icon: "flash-outline", label: "No convenience fee on wallet payments", color: "#FF7043" },
                { icon: "shield-checkmark-outline", label: "100% secure & RBI compliant", color: "#4DB6AC" },
                { icon: "gift-outline", label: "Earn 2% cashback on all purchases", color: "#9C27B0" },
              ].map((p) => (
                <View key={p.label} style={styles.perkRow}>
                  <View style={[styles.perkIcon, { backgroundColor: p.color + "18" }]}>
                    <Ionicons name={p.icon as any} size={18} color={p.color} />
                  </View>
                  <Text style={styles.perkText}>{p.label}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.txnsTitle}>Transaction History</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.txnRow}>
            <View style={[styles.txnIcon, { backgroundColor: item.color + "18" }]}>
              <Ionicons name={item.icon as any} size={22} color={item.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.txnLabel}>{item.label}</Text>
              <Text style={styles.txnDate}>{item.date}</Text>
            </View>
            <Text style={[styles.txnAmount, { color: item.type === "credit" ? "#4CAF50" : "#F44336" }]}>
              {item.type === "credit" ? "+" : "-"}₹{item.amount}
            </Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#F5F5F5", marginLeft: 66 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  balanceCard: { margin: 16, borderRadius: 24, padding: 20, gap: 6 },
  balanceLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "rgba(255,255,255,0.8)" },
  balanceAmount: { fontFamily: "Fraunces_700Bold", fontSize: 42, color: "#FFFFFF" },
  balanceActions: { flexDirection: "row", backgroundColor: "#FFFFFF", borderRadius: 14, marginTop: 12, overflow: "hidden" },
  balanceBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12 },
  balanceBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  balanceDivider: { width: 1, backgroundColor: "#F5F5F5" },
  quickAddRow: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginBottom: 12 },
  quickAddBtn: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 10, paddingVertical: 8, alignItems: "center", backgroundColor: "#FFFFFF" },
  quickAddText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  perksCard: { backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 16, padding: 14, gap: 12, marginBottom: 16 },
  perkRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  perkIcon: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  perkText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238", flex: 1 },
  txnsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 4 },
  txnRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#FFFFFF" },
  txnIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  txnLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  txnDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  txnAmount: { fontFamily: "Nunito_700Bold", fontSize: 16 },
});
