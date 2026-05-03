import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, FlatList, Modal, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const INITIAL_TRANSACTIONS = [
  { id: "t1", type: "credit", label: "Order Refund", amount: 499, date: "May 1, 2026", icon: "arrow-down-circle-outline", color: "#4CAF50" },
  { id: "t2", type: "debit", label: "Order #TH23421", amount: 1299, date: "Apr 28, 2026", icon: "arrow-up-circle-outline", color: "#F44336" },
  { id: "t3", type: "credit", label: "Cashback Earned", amount: 50, date: "Apr 25, 2026", icon: "arrow-down-circle-outline", color: "#4CAF50" },
  { id: "t4", type: "debit", label: "Order #TH23389", amount: 799, date: "Apr 20, 2026", icon: "arrow-up-circle-outline", color: "#F44336" },
  { id: "t5", type: "credit", label: "Referral Bonus", amount: 100, date: "Apr 15, 2026", icon: "gift-outline", color: "#FF7043" },
  { id: "t6", type: "credit", label: "Added Money", amount: 500, date: "Apr 10, 2026", icon: "add-circle-outline", color: "#4CAF50" },
];

const QUICK_AMOUNTS = [100, 200, 500, 1000];
const PAYMENT_METHODS = ["UPI", "Debit Card", "Credit Card", "Net Banking"];

export default function WalletScreen() {
  const insets = useSafeAreaInsets();
  const [balance, setBalance] = useState(849);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const handleAddMoney = () => {
    const amt = parseInt(addAmount);
    if (!amt || amt < 10) { Alert.alert("Invalid Amount", "Please enter a valid amount (min ₹10)"); return; }
    setLoading(true);
    setTimeout(() => {
      setBalance((b) => b + amt);
      setTransactions((prev) => [{
        id: `t_${Date.now()}`,
        type: "credit",
        label: `Added via ${selectedPayment}`,
        amount: amt,
        date: "Just now",
        icon: "add-circle-outline",
        color: "#4CAF50",
      }, ...prev]);
      setLoading(false);
      setShowAddModal(false);
      setAddAmount("");
      Alert.alert("Money Added! ✅", `₹${amt} added to your wallet successfully.`);
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>TailoHive Wallet</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
        ListHeaderComponent={
          <>
            {/* Balance card */}
            <LinearGradient colors={["#FF7043", "#E64A19"]} style={styles.balanceCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>₹{balance.toLocaleString()}.00</Text>
              <View style={styles.balanceActions}>
                <TouchableOpacity style={styles.balanceBtn} onPress={() => setShowAddModal(true)}>
                  <Ionicons name="add-circle-outline" size={18} color="#FF7043" />
                  <Text style={styles.balanceBtnText}>Add Money</Text>
                </TouchableOpacity>
                <View style={styles.balanceDivider} />
                <TouchableOpacity style={styles.balanceBtn} onPress={() => Alert.alert("Withdraw", "Minimum withdrawal is ₹100", [{ text: "OK" }])}>
                  <Ionicons name="arrow-up-circle-outline" size={18} color="#FF7043" />
                  <Text style={styles.balanceBtnText}>Withdraw</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>

            {/* Quick add amounts */}
            <View style={styles.quickAddRow}>
              {QUICK_AMOUNTS.map((amt) => (
                <TouchableOpacity key={amt} style={styles.quickAddBtn} onPress={() => {
                  setAddAmount(String(amt));
                  setShowAddModal(true);
                }}>
                  <Text style={styles.quickAddText}>+₹{amt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Stats row */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statValue}>₹{transactions.filter(t => t.type === "credit").reduce((s, t) => s + t.amount, 0)}</Text>
                <Text style={styles.statLabel}>Total Added</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: "#F44336" }]}>₹{transactions.filter(t => t.type === "debit").reduce((s, t) => s + t.amount, 0)}</Text>
                <Text style={styles.statLabel}>Total Spent</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statBox}>
                <Text style={[styles.statValue, { color: "#FF9800" }]}>₹150</Text>
                <Text style={styles.statLabel}>Cashback</Text>
              </View>
            </View>

            <Text style={styles.txTitle}>Transaction History</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.txRow}>
            <View style={[styles.txIcon, { backgroundColor: item.color + "18" }]}>
              <Ionicons name={item.icon as any} size={20} color={item.color} />
            </View>
            <View style={styles.txInfo}>
              <Text style={styles.txLabel}>{item.label}</Text>
              <Text style={styles.txDate}>{item.date}</Text>
            </View>
            <Text style={[styles.txAmount, { color: item.type === "credit" ? "#4CAF50" : "#F44336" }]}>
              {item.type === "credit" ? "+" : "-"}₹{item.amount}
            </Text>
          </View>
        )}
      />

      {/* Add Money Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent onRequestClose={() => setShowAddModal(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowAddModal(false)} />
        <View style={[styles.addSheet, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 16 }]}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Add Money to Wallet</Text>

          {/* Amount input */}
          <View style={styles.amountInput}>
            <Text style={styles.rupeeSign}>₹</Text>
            <TextInput
              style={styles.amountField}
              value={addAmount}
              onChangeText={setAddAmount}
              placeholder="Enter amount"
              placeholderTextColor="#BDBDBD"
              keyboardType="numeric"
              autoFocus
            />
          </View>

          {/* Quick amounts */}
          <View style={{ flexDirection: "row", gap: 8, marginBottom: 16 }}>
            {QUICK_AMOUNTS.map((amt) => (
              <TouchableOpacity key={amt} style={[styles.quickChip, addAmount === String(amt) && styles.quickChipActive]} onPress={() => setAddAmount(String(amt))}>
                <Text style={[styles.quickChipText, addAmount === String(amt) && { color: "#FF7043" }]}>₹{amt}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Payment method */}
          <Text style={styles.payLabel}>Pay via</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
            {PAYMENT_METHODS.map((pm) => (
              <TouchableOpacity key={pm} style={[styles.payChip, selectedPayment === pm && styles.payChipActive]} onPress={() => setSelectedPayment(pm)}>
                <Text style={[styles.payChipText, selectedPayment === pm && { color: "#FF7043" }]}>{pm}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={[styles.addBtn, loading && { opacity: 0.6 }]} onPress={handleAddMoney} disabled={loading}>
            <Text style={styles.addBtnText}>{loading ? "Processing..." : `Add ₹${addAmount || "0"} via ${selectedPayment}`}</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  balanceCard: { margin: 16, borderRadius: 24, padding: 24, gap: 8 },
  balanceLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "rgba(255,255,255,0.8)" },
  balanceAmount: { fontFamily: "Fraunces_700Bold", fontSize: 36, color: "#FFFFFF" },
  balanceActions: { flexDirection: "row", backgroundColor: "#FFFFFF", borderRadius: 14, marginTop: 8, overflow: "hidden" },
  balanceBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12 },
  balanceBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  balanceDivider: { width: 1, backgroundColor: "#EEEEEE" },
  quickAddRow: { flexDirection: "row", paddingHorizontal: 16, gap: 8, marginBottom: 12 },
  quickAddBtn: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 12, paddingVertical: 10, alignItems: "center", borderWidth: 1, borderColor: "#EEEEEE" },
  quickAddText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  statsRow: { flexDirection: "row", backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 16, marginBottom: 16, padding: 16, alignItems: "center" },
  statBox: { flex: 1, alignItems: "center", gap: 3 },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 16, color: "#4CAF50" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  statDivider: { width: 1, height: 36, backgroundColor: "#EEEEEE" },
  txTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 8 },
  txRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#F5F5F5", gap: 12 },
  txIcon: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  txInfo: { flex: 1 },
  txLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  txDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  txAmount: { fontFamily: "Fraunces_700Bold", fontSize: 16 },
  modalOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  addSheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, paddingHorizontal: 16 },
  sheetHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  sheetTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", marginBottom: 16 },
  amountInput: { flexDirection: "row", alignItems: "center", borderWidth: 2, borderColor: "#FF7043", borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, marginBottom: 12, backgroundColor: "#FFF3F0" },
  rupeeSign: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#FF7043", marginRight: 4 },
  amountField: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A", flex: 1 },
  quickChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA" },
  quickChipActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  quickChipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  payLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", marginBottom: 8 },
  payChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA" },
  payChipActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  payChipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  addBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
