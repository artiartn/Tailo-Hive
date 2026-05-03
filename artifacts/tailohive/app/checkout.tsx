import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/contexts/CartContext";

const WALLET_BALANCE = 849;

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", sub: "Google Pay, PhonePe, Paytm", emoji: "📱" },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, Mastercard, RuPay", emoji: "💳" },
  { id: "netbank", label: "Net Banking", sub: "All major banks supported", emoji: "🏦" },
  { id: "wallet", label: "TailoHive Wallet", sub: `Balance: ₹${WALLET_BALANCE.toLocaleString()}`, emoji: "👛" },
  { id: "cod", label: "Cash on Delivery", sub: "Pay when delivered", emoji: "💵" },
];

const VALID_COUPONS: Record<string, { type: "pct" | "fixed"; value: number; label: string }> = {
  WELCOME100: { type: "fixed", value: 100, label: "₹100 welcome discount" },
  PETFOOD20: { type: "pct", value: 20, label: "20% off on pet food" },
  GROOMING50: { type: "fixed", value: 50, label: "₹50 grooming special" },
};

const SAVED_ADDRESS = {
  name: "Rahul Sharma",
  line1: "42, Bandra West",
  line2: "Mumbai, Maharashtra 400050",
  phone: "+91 9876543210",
};

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, total, clearCart, updateQuantity, removeItem } = useCart();
  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId] = useState(`TH${Math.floor(Math.random() * 90000) + 10000}`);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<null | { code: string; type: "pct" | "fixed"; value: number; label: string }>(null);
  const [couponError, setCouponError] = useState("");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const deliveryFee = total > 499 ? 0 : 49;
  const gst = Math.round(total * 0.18);

  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === "pct"
      ? Math.round(total * appliedCoupon.value / 100)
      : Math.min(appliedCoupon.value, total)
    : 0;

  const subtotalAfterCoupon = total - couponDiscount;
  const grandTotal = subtotalAfterCoupon + deliveryFee + gst;

  const walletUsed = selectedPayment === "wallet" ? Math.min(WALLET_BALANCE, grandTotal) : 0;
  const amountDue = Math.max(0, grandTotal - walletUsed);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    setCouponError("");
    if (!code) return;
    const found = VALID_COUPONS[code];
    if (!found) {
      setCouponError("Invalid coupon code. Try WELCOME100, PETFOOD20, or GROOMING50");
      return;
    }
    setAppliedCoupon({ code, ...found });
    setCouponCode("");
  };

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
        <Text style={styles.successSub}>Your furry friend's goodies are on the way!{"\n"}Estimated delivery: 2-4 days</Text>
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 12, gap: 12, paddingBottom: 130 }}>
        {/* Delivery address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}><Ionicons name="location-outline" size={16} color="#FF7043" /></View>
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

        {/* Items with quantity stepper */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}><Ionicons name="bag-outline" size={16} color="#FF7043" /></View>
            <Text style={styles.cardTitle}>{items.length} Items</Text>
          </View>
          {items.map((item) => (
            <View key={item.id} style={styles.checkoutItemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName} numberOfLines={2}>{item.product_name}</Text>
                {item.variant && <Text style={styles.itemVariant}>{item.variant}</Text>}
                <Text style={styles.itemUnitPrice}>₹{item.price} each</Text>
              </View>
              <View style={styles.itemControls}>
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Text style={styles.qtyBtnText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Coupon */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}><Ionicons name="pricetag-outline" size={16} color="#FF7043" /></View>
            <Text style={styles.cardTitle}>Coupon Code</Text>
            <TouchableOpacity onPress={() => router.push("/coupons" as any)}>
              <Text style={styles.changeBtnText}>Browse</Text>
            </TouchableOpacity>
          </View>

          {appliedCoupon ? (
            <View style={styles.couponApplied}>
              <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
              <View style={{ flex: 1 }}>
                <Text style={styles.couponAppliedCode}>{appliedCoupon.code}</Text>
                <Text style={styles.couponAppliedDesc}>{appliedCoupon.label}</Text>
              </View>
              <TouchableOpacity onPress={() => setAppliedCoupon(null)}>
                <Ionicons name="close-circle" size={20} color="#F44336" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.couponInputRow}>
              <TextInput
                style={styles.couponInput}
                value={couponCode}
                onChangeText={(v) => { setCouponCode(v.toUpperCase()); setCouponError(""); }}
                placeholder="Enter coupon code"
                placeholderTextColor="#BDBDBD"
                autoCapitalize="characters"
                returnKeyType="done"
                onSubmitEditing={handleApplyCoupon}
              />
              <TouchableOpacity
                style={[styles.applyBtn, !couponCode.trim() && { opacity: 0.5 }]}
                onPress={handleApplyCoupon}
                disabled={!couponCode.trim()}
              >
                <Text style={styles.applyBtnText}>Apply</Text>
              </TouchableOpacity>
            </View>
          )}
          {couponError ? <Text style={styles.couponError}>{couponError}</Text> : null}
        </View>

        {/* Payment methods */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIconBg}><Ionicons name="wallet-outline" size={16} color="#FF7043" /></View>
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
            <View style={styles.cardIconBg}><Ionicons name="receipt-outline" size={16} color="#FF7043" /></View>
            <Text style={styles.cardTitle}>Price Summary</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Items ({items.length})</Text>
            <Text style={styles.priceValue}>₹{total.toLocaleString()}</Text>
          </View>
          {couponDiscount > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: "#4CAF50" }]}>Coupon ({appliedCoupon?.code})</Text>
              <Text style={[styles.priceValue, { color: "#4CAF50" }]}>−₹{couponDiscount.toLocaleString()}</Text>
            </View>
          )}
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery</Text>
            <Text style={[styles.priceValue, deliveryFee === 0 && { color: "#4CAF50" }]}>
              {deliveryFee === 0 ? "FREE ✓" : `₹${deliveryFee}`}
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>GST (18%)</Text>
            <Text style={styles.priceValue}>₹{gst.toLocaleString()}</Text>
          </View>
          {walletUsed > 0 && (
            <View style={styles.priceRow}>
              <Text style={[styles.priceLabel, { color: "#FF7043" }]}>👛 Wallet Applied</Text>
              <Text style={[styles.priceValue, { color: "#FF7043" }]}>−₹{walletUsed.toLocaleString()}</Text>
            </View>
          )}
          <View style={[styles.priceRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>
              {walletUsed > 0 ? "Amount Due" : "Total Payable"}
            </Text>
            <Text style={styles.totalValue}>₹{amountDue.toLocaleString()}</Text>
          </View>
          {walletUsed > 0 && amountDue === 0 && (
            <View style={{ backgroundColor: "#E8F5E9", borderRadius: 10, padding: 10, marginTop: 4 }}>
              <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4CAF50", textAlign: "center" }}>
                ✓ Fully covered by TailoHive Wallet!
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Place order bar */}
      <View style={[styles.orderBar, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 8 }]}>
        <View>
          <Text style={styles.orderTotal}>₹{amountDue.toLocaleString()}</Text>
          <Text style={styles.orderSub}>
            {walletUsed > 0 ? `Wallet saves ₹${walletUsed}` : "Total payable"}
          </Text>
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
  checkoutItemRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  itemName: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A", lineHeight: 18 },
  itemVariant: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", marginTop: 2 },
  itemUnitPrice: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", marginTop: 2 },
  itemControls: { alignItems: "flex-end", gap: 6 },
  qtyRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#F5F5F5", borderRadius: 10, overflow: "hidden" },
  qtyBtn: { width: 30, height: 30, alignItems: "center", justifyContent: "center" },
  qtyBtnText: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#263238", lineHeight: 22 },
  qtyNum: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", paddingHorizontal: 8 },
  itemTotal: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  couponInputRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  couponInput: { flex: 1, backgroundColor: "#F5F5F5", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238", letterSpacing: 1 },
  applyBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 18, paddingVertical: 12 },
  applyBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  couponApplied: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#E8F5E9", borderRadius: 12, padding: 12 },
  couponAppliedCode: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  couponAppliedDesc: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#4CAF50" },
  couponError: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#F44336", marginTop: 4 },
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
  orderBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  orderTotal: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  orderSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  placeBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14, minWidth: 140, alignItems: "center" },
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
