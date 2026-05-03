import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/contexts/CartContext";

const PAYMENT_METHODS = [
  { id: "upi", icon: "phone-portrait-outline", label: "UPI", sub: "Google Pay, PhonePe, Paytm" },
  { id: "card", icon: "card-outline", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay" },
  { id: "netbank", icon: "laptop-outline", label: "Net Banking", sub: "All major banks" },
  { id: "cod", icon: "cash-outline", label: "Cash on Delivery", sub: "Pay when delivered" },
];

const SAVED_ADDRESS = { name: "Rahul Sharma", line1: "42, Bandra West", line2: "Mumbai, Maharashtra 400050", phone: "+91 9876543210" };

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, total, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [placed, setPlaced] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const deliveryFee = total > 499 ? 0 : 49;
  const grandTotal = total + deliveryFee;

  if (placed) {
    return (
      <View style={styles.successPage}>
        <View style={styles.successCircle}>
          <Text style={{ fontSize: 60 }}>🎉</Text>
        </View>
        <Text style={styles.successTitle}>Order Placed!</Text>
        <Text style={styles.successSub}>Your furry friend's goodies are on the way!</Text>
        <Text style={styles.successOrder}>Order #TH{Math.floor(Math.random() * 90000) + 10000}</Text>
        <TouchableOpacity style={styles.trackBtn} onPress={() => router.replace("/(tabs)")}>
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.continueBtn} onPress={() => router.replace("/(tabs)/shop")}>
          <Text style={styles.continueBtnText}>Continue Shopping</Text>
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
        <Text style={styles.title}>Checkout</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 100 }}>
        {/* Delivery address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="location-outline" size={18} color="#FF7043" />
            <Text style={styles.cardTitle}>Delivery Address</Text>
            <TouchableOpacity style={styles.changeBtn} onPress={() => router.push("/address" as any)}>
              <Text style={styles.changeBtnText}>Change</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.addrName}>{SAVED_ADDRESS.name}</Text>
          <Text style={styles.addrLine}>{SAVED_ADDRESS.line1}</Text>
          <Text style={styles.addrLine}>{SAVED_ADDRESS.line2}</Text>
          <Text style={styles.addrPhone}>{SAVED_ADDRESS.phone}</Text>
        </View>

        {/* Items summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="bag-outline" size={18} color="#FF7043" />
            <Text style={styles.cardTitle}>{items.length} Items</Text>
          </View>
          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemQty}>{item.quantity}×</Text>
              <Text style={styles.itemName} numberOfLines={1}>{item.product.name}</Text>
              <Text style={styles.itemPrice}>₹{item.product.price * item.quantity}</Text>
            </View>
          ))}
        </View>

        {/* Payment */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="wallet-outline" size={18} color="#FF7043" />
            <Text style={styles.cardTitle}>Payment Method</Text>
          </View>
          {PAYMENT_METHODS.map((pm) => (
            <TouchableOpacity
              key={pm.id}
              style={[styles.paymentRow, selectedPayment === pm.id && styles.paymentRowActive]}
              onPress={() => setSelectedPayment(pm.id)}
              activeOpacity={0.8}
            >
              <View style={[styles.radioOuter, selectedPayment === pm.id && styles.radioOuterActive]}>
                {selectedPayment === pm.id && <View style={styles.radioInner} />}
              </View>
              <Ionicons name={pm.icon as any} size={20} color={selectedPayment === pm.id ? "#FF7043" : "#757575"} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.payLabel, selectedPayment === pm.id && { color: "#FF7043" }]}>{pm.label}</Text>
                <Text style={styles.paySub}>{pm.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Price Summary</Text>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Items ({items.length})</Text>
            <Text style={styles.priceValue}>₹{total}</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery</Text>
            <Text style={[styles.priceValue, deliveryFee === 0 && { color: "#4CAF50" }]}>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</Text>
          </View>
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{grandTotal}</Text>
          </View>
        </View>

        {/* Coupon */}
        <TouchableOpacity style={styles.couponRow} onPress={() => router.push("/coupons" as any)} activeOpacity={0.8}>
          <Ionicons name="pricetag-outline" size={18} color="#FF7043" />
          <Text style={styles.couponText}>Apply Coupon / TailPoints</Text>
          <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
        </TouchableOpacity>
      </ScrollView>

      {/* Place order bar */}
      <View style={[styles.orderBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
        <View>
          <Text style={styles.orderTotal}>₹{grandTotal}</Text>
          <Text style={styles.orderSub}>Total Payable</Text>
        </View>
        <TouchableOpacity
          style={[styles.placeBtn, items.length === 0 && { opacity: 0.5 }]}
          disabled={items.length === 0}
          onPress={() => { clearCart(); setPlaced(true); }}
        >
          <Text style={styles.placeBtnText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 6 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 8 },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", flex: 1 },
  changeBtn: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  changeBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  addrName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  addrLine: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  addrPhone: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575", marginTop: 2 },
  itemRow: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  itemQty: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575", width: 28 },
  itemName: { flex: 1, fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A" },
  itemPrice: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  paymentRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  paymentRowActive: { backgroundColor: "#FFF3F0", borderRadius: 10, marginHorizontal: -4, paddingHorizontal: 4 },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#BDBDBD", alignItems: "center", justifyContent: "center" },
  radioOuterActive: { borderColor: "#FF7043" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#FF7043" },
  payLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  paySub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  priceRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 5 },
  priceLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  priceValue: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  totalRow: { borderTopWidth: 1, borderTopColor: "#EEEEEE", paddingTop: 10, marginTop: 4 },
  totalLabel: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#1A1A1A" },
  totalValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  couponRow: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14 },
  couponText: { flex: 1, fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  orderBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  orderTotal: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  orderSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  placeBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 28, paddingVertical: 14 },
  placeBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  successPage: { flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  successCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  successTitle: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A" },
  successSub: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#757575", textAlign: "center" },
  successOrder: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043", marginTop: 4 },
  trackBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14, marginTop: 16, width: "100%", alignItems: "center" },
  trackBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  continueBtn: { backgroundColor: "#F5F5F5", borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14, width: "100%", alignItems: "center" },
  continueBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#263238" },
});
