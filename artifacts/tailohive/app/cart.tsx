import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useCart } from "@/contexts/CartContext";

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { items, itemCount, total, removeItem, updateQuantity } = useCart();
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const deliveryFee = total >= 599 ? 0 : 49;
  const gst = Math.round(total * 0.18);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Cart</Text>
        {itemCount > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{itemCount}</Text>
          </View>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Add some items to get started</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => router.push("/(tabs)/shop" as any)}>
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(i) => i.id}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <Image source={{ uri: item.product_image }} style={styles.itemImg} contentFit="cover" />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemBrand}>{item.brand}</Text>
                  <Text style={styles.itemName} numberOfLines={2}>{item.product_name}</Text>
                  {item.variant && (
                    <View style={styles.variantPill}>
                      <Text style={styles.variantText}>{item.variant}</Text>
                    </View>
                  )}
                  <View style={styles.itemBottom}>
                    <Text style={styles.itemPrice}>₹{(item.price * item.quantity).toLocaleString()}</Text>
                    <View style={styles.qtyControl}>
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
                  </View>
                </View>
                <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.deleteBtn}>
                  <Ionicons name="trash-outline" size={18} color="#F44336" />
                </TouchableOpacity>
              </View>
            )}
            ListFooterComponent={
              <View style={styles.summary}>
                <Text style={styles.summaryTitle}>Order Summary</Text>
                {[
                  { label: "Subtotal", value: `₹${total.toLocaleString()}` },
                  { label: "Delivery", value: deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`, green: deliveryFee === 0 },
                  { label: "GST (18%)", value: `₹${gst}` },
                ].map((row) => (
                  <View key={row.label} style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>{row.label}</Text>
                    <Text style={[styles.summaryValue, row.green && { color: "#4CAF50" }]}>{row.value}</Text>
                  </View>
                ))}
                <View style={[styles.summaryRow, styles.totalRow]}>
                  <Text style={styles.totalLabel}>Total</Text>
                  <Text style={styles.totalValue}>₹{(total + deliveryFee + gst).toLocaleString()}</Text>
                </View>
              </View>
            }
          />

          <View style={[styles.checkoutBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 0) }]}>
            <View>
              <Text style={styles.checkoutTotal}>₹{(total + deliveryFee + gst).toLocaleString()}</Text>
              <Text style={styles.checkoutSub}>{itemCount} items</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.85}>
              <Text style={styles.checkoutBtnText}>Proceed to Checkout →</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    gap: 12,
  },
  backBtn: { padding: 4 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  countBadge: {
    backgroundColor: "#FF7043",
    borderRadius: 10,
    minWidth: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  countText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  emptyIcon: { fontSize: 64 },
  emptyTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  emptySubtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  shopBtn: { marginTop: 16, backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14 },
  shopBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  list: { padding: 12, gap: 10, paddingBottom: 20 },
  cartItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  itemImg: { width: 70, height: 70, borderRadius: 12, backgroundColor: "#F5F5F5" },
  itemInfo: { flex: 1 },
  itemBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase", letterSpacing: 0.5 },
  itemName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18, marginTop: 2 },
  variantPill: { backgroundColor: "#F5F5F5", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, alignSelf: "flex-start", marginTop: 4 },
  variantText: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575" },
  itemBottom: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  itemPrice: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  qtyControl: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#F5F5F5", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  qtyBtn: { width: 22, height: 22, alignItems: "center", justifyContent: "center" },
  qtyBtnText: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#263238", lineHeight: 22 },
  qtyNum: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", minWidth: 20, textAlign: "center" },
  deleteBtn: { padding: 4 },
  summary: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    marginHorizontal: 0,
    marginTop: 8,
  },
  summaryTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 4 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  summaryLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  summaryValue: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 10,
    marginTop: 4,
  },
  totalLabel: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#1A1A1A" },
  totalValue: { fontFamily: "Nunito_800ExtraBold", fontSize: 18, color: "#1A1A1A" },
  checkoutBar: {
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
  checkoutTotal: { fontFamily: "Nunito_800ExtraBold", fontSize: 18, color: "#1A1A1A" },
  checkoutSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  checkoutBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 20, paddingVertical: 14 },
  checkoutBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
