import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const RETURN_REASONS = [
  "Wrong item delivered",
  "Damaged/defective product",
  "Product not as described",
  "Missing parts or accessories",
  "Changed my mind",
  "Better price available elsewhere",
  "Other",
];

const REFUND_METHODS = [
  { id: "original", label: "Original payment method", sub: "Credit/UPI used for purchase", icon: "card-outline" },
  { id: "wallet", label: "TailoHive Wallet", sub: "Instant credit", icon: "wallet-outline" },
];

export default function OrderReturnScreen() {
  const insets = useSafeAreaInsets();
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [refundMethod, setRefundMethod] = useState("original");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  if (submitted) {
    return (
      <View style={styles.successPage}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
        </View>
        <Text style={styles.successTitle}>Return Requested!</Text>
        <Text style={styles.successSub}>
          Your return request has been submitted. A pickup agent will contact you within 24 hours.
        </Text>
        <Text style={styles.returnId}>Return ID: RET{Math.floor(Math.random() * 90000) + 10000}</Text>
        <TouchableOpacity style={styles.doneBtn} onPress={() => router.replace("/orders" as any)}>
          <Text style={styles.doneBtnText}>View My Orders</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Return / Exchange</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}>
        {/* Info banner */}
        <View style={styles.infoBanner}>
          <Ionicons name="information-circle-outline" size={20} color="#4DB6AC" />
          <Text style={styles.infoBannerText}>Easy 30-day returns. Free pickup for eligible orders over ₹499.</Text>
        </View>

        {/* Order info */}
        <View style={styles.orderCard}>
          <Text style={styles.orderLabel}>Order #TH23421</Text>
          <Text style={styles.orderItem}>Royal Canin Adult Dog Food 3kg</Text>
          <Text style={styles.orderDate}>Delivered Apr 28, 2026</Text>
        </View>

        {/* Return reason */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reason for Return</Text>
          {RETURN_REASONS.map((r) => (
            <TouchableOpacity
              key={r}
              style={styles.reasonRow}
              onPress={() => setSelectedReason(r)}
              activeOpacity={0.8}
            >
              <View style={[styles.radioOuter, selectedReason === r && styles.radioOuterActive]}>
                {selectedReason === r && <View style={styles.radioInner} />}
              </View>
              <Text style={[styles.reasonText, selectedReason === r && { color: "#FF7043" }]}>{r}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Additional Details (optional)</Text>
          <TextInput
            style={styles.textInput}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the issue in detail..."
            placeholderTextColor="#BDBDBD"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Refund method */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Refund Method</Text>
          {REFUND_METHODS.map((m) => (
            <TouchableOpacity
              key={m.id}
              style={[styles.refundRow, refundMethod === m.id && styles.refundRowActive]}
              onPress={() => setRefundMethod(m.id)}
              activeOpacity={0.8}
            >
              <View style={[styles.radioOuter, refundMethod === m.id && styles.radioOuterActive]}>
                {refundMethod === m.id && <View style={styles.radioInner} />}
              </View>
              <Ionicons name={m.icon as any} size={20} color={refundMethod === m.id ? "#FF7043" : "#757575"} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.refundLabel, refundMethod === m.id && { color: "#FF7043" }]}>{m.label}</Text>
                <Text style={styles.refundSub}>{m.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Policy */}
        <View style={styles.policyCard}>
          <Text style={styles.policyTitle}>Return Policy</Text>
          {["Pickup within 2-4 business days", "Refund processed in 5-7 business days", "Wallet refunds are instant", "Items must be unused & in original packaging"].map((p) => (
            <View key={p} style={styles.policyRow}>
              <Ionicons name="checkmark-circle-outline" size={16} color="#4CAF50" />
              <Text style={styles.policyText}>{p}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.submitBtn, !selectedReason && { opacity: 0.5 }]}
          disabled={!selectedReason}
          onPress={() => setSubmitted(true)}
        >
          <Text style={styles.submitBtnText}>Submit Return Request</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  infoBanner: { flexDirection: "row", alignItems: "flex-start", gap: 8, backgroundColor: "#E0F2F1", borderRadius: 14, padding: 12 },
  infoBannerText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238", flex: 1, lineHeight: 20 },
  orderCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 4 },
  orderLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  orderItem: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  orderDate: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", marginBottom: 12 },
  reasonRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#BDBDBD", alignItems: "center", justifyContent: "center" },
  radioOuterActive: { borderColor: "#FF7043" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#FF7043" },
  reasonText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A", flex: 1 },
  textInput: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, padding: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", minHeight: 100 },
  refundRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  refundRowActive: { backgroundColor: "#FFF3F0", borderRadius: 10, marginHorizontal: -4, paddingHorizontal: 4 },
  refundLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  refundSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 1 },
  policyCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 10 },
  policyTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A" },
  policyRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  policyText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#263238", flex: 1, lineHeight: 20 },
  submitBtn: { backgroundColor: "#FF7043", borderRadius: 16, paddingVertical: 16, alignItems: "center" },
  submitBtnText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  successPage: { flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  successIcon: { marginBottom: 8 },
  successTitle: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A" },
  successSub: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#757575", textAlign: "center", lineHeight: 24 },
  returnId: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#4CAF50" },
  doneBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 40, paddingVertical: 14, marginTop: 12 },
  doneBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
