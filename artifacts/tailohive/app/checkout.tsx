import { router } from "expo-router";
import React, { useState } from "react";
import { ActivityIndicator, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/contexts/CartContext";

const PAYMENT_METHODS = [
  { id: "upi", icon: "phone-portrait-outline", label: "UPI", sub: "Google Pay, PhonePe, Paytm", emoji: "📱" },
  { id: "card", icon: "card-outline", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", emoji: "💳" },
  { id: "netbank", icon: "laptop-outline", label: "Net Banking", sub: "All major banks supported", emoji: "🏦" },
  { id: "wallet", icon: "wallet-outline", label: "TailoHive Wallet", sub: "Balance: ₹849", emoji: "👛" },
  { id: "cod", icon: "cash-outline", label: "Cash on Delivery", sub: "Pay when delivered", emoji: "💵" },
];

const SAVED_ADDRESS = {
  name: "Rahul Sharma",
  line1: "42, Bandra West",
  line2: "Mumbai, Maharashtra 400050",
  phone: "+91 9876543210",
};

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, total, clearCart } = useCart();
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId] = useState(`TH${Math.floor(Math.random() * 90000) + 10000}`);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const deliveryFee = total > 499 ? 0 : 49;
  const gst = Math.round(total * 0.18);
  const grandTotal = total + deliveryFee + gst;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    await new Promise((r) => setTimeout(r, 1800));
    clearCart();
    setPlacing(false);
    setPlaced(true);
  };

  if (placed) {
    return (
      <View style={styles.successPage}>
        <View style={styles.successCircle}>
          <Text style={{ fontSize: 60 }}>🎉</Text>
        </View>
        <Text style={styles.successTitle}>Order Placed!</Text>
        <Text style={styles.successSub}>Your furry friend's goodies are on the way! Estimated delivery: 2-4 days</Text>
        <View style={styles.orderIdBadge}>
          <Text style={styles.successOrder}>Order #{orderId}</Text>
        </View>
        <TouchableOpacity style={styles.trackBtn} onPress={() => router.replace("/tracking" as any)}>
          <Ionicons name="navigate-outline" size={18} color="#FFFFFF" />
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.continueBtn} onPress={() => router.replace("/(tabs)" as any)}>
          <Text style={styles.continueBtnText}>Back to Home</Text>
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
        <Text style={styles.itemCount}>{items.length} items</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 120 }}>
        {/* Delivery address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}>
              <Ionicons name="location-outline" size={16} color="#FF7043" />
            </View>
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
            <View style={styles.cardIconBg}>
              <Ionicons name="bag-outline" size={16} color="#FF7043" />
            </View>
            <Text style={styles.cardTitle}>{items.length} Items</Text>
          </View>
          {items.map((item) => (
            <View key={item.id} style={styles.itemRow}>
              <Text style={styles.itemQty}>{item.quantity}×</Text>
              <Text style={styles.itemName} numberOfLines={1}>{item.product_name}</Text>
              <Text style={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString()}</Text>
            </View>
          ))}
        </View>

        {/* Payment methods */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}>
              <Ionicons name="wallet-outline" size={16} color="#FF7043" />
            </View>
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
              <Text style={styles.payEmoji}>{pm.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.payLabel, selectedPayment === pm.id && { color: "#FF7043" }]}>{pm.label}</Text>
                <Text style={styles.paySub}>{pm.sub}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price summary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}>
              <Ionicons name="receipt-outline" size={16} color="#FF7043" />
            </View>
            <Text style={styles.cardTitle}>Price Summary</Text>
          </View>
          {[
            { label: `Items (${items.length})`, value: `₹${total.toLocaleString()}` },
            { label: "Delivery", value: deliveryFee === 0 ? "FREE ✓" : `₹${deliveryFee}`, green: deliveryFee === 0 },
            { label: "GST (18%)", value: `₹${gst.toLocaleString()}` },
          ].map((row) => (
            <View key={row.label} style={styles.priceRow}>
              <Text style={styles.priceLabel}>{row.label}</Text>
              <Text style={[styles.priceValue, row.green && { color: "#4CAF50" }]}>{row.value}</Text>
            </View>
          ))}
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalValue}>₹{grandTotal.toLocaleString()}</Text>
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
      <View style={[styles.orderBar, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 8 }]}>
        <View>
          <Text style={styles.orderTotal}>₹{grandTotal.toLocaleString()}</Text>
          <Text style={styles.orderSub}>Total payable</Text>
        </View>
        <TouchableOpacity
          style={[styles.placeBtn, (items.length === 0 || placing) && { opacity: 0.6 }]}
          disabled={items.length === 0 || placing}
          onPress={handlePlaceOrder}
        >
          {placing ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.placeBtnText}>Place Order 🎉</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  itemCount: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 6 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 },
  cardIconBg: { width: 30, height: 30, borderRadius: 8, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", flex: 1 },
  changeBtn: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  changeBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  addrName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  addrLine: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  addrPhone: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575", marginTop: 2 },
  itemRow: { flexDirection: "row", alignItems: "center", gap: 6, paddingVertical: 6, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  itemQty: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575", width: 28 },
  itemName: { flex: 1, fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A" },
  itemPrice: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  paymentRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  paymentRowActive: { backgroundColor: "#FFF3F0", borderRadius: 10, marginHorizontal: -4, paddingHorizontal: 4 },
  radioOuter: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, borderColor: "#BDBDBD", alignItems: "center", justifyContent: "center" },
  radioOuterActive: { borderColor: "#FF7043" },
  radioInner: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#FF7043" },
  payEmoji: { fontSize: 22 },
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
  orderBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  orderTotal: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  orderSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  placeBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14, minWidth: 120, alignItems: "center" },
  placeBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  successPage: { flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  successCircle: { width: 130, height: 130, borderRadius: 65, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  successTitle: { fontFamily: "Fraunces_700Bold", fontSize: 30, color: "#1A1A1A" },
  successSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", lineHeight: 22 },
  orderIdBadge: { backgroundColor: "#FFF3F0", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8, marginTop: 4 },
  successOrder: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  trackBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14, marginTop: 16, width: "100%", alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 8 },
  trackBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  continueBtn: { backgroundColor: "#F5F5F5", borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14, width: "100%", alignItems: "center" },
  continueBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#263238" },
});
