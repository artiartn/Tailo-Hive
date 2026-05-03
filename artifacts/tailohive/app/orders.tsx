import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
import { MOCK_ORDERS } from "@/data/mockData";

const STATUS_LABELS: Record<string, { label: string; bg: string; color: string; icon: string }> = {
  pending: { label: "Pending", bg: "#FFF3F0", color: "#FF7043", icon: "time-outline" },
  confirmed: { label: "Confirmed", bg: "#FFF3F0", color: "#FF7043", icon: "checkmark-circle-outline" },
  shipped: { label: "Shipped", bg: "#E3F2FD", color: "#1976D2", icon: "cube-outline" },
  out_for_delivery: { label: "Out for Delivery", bg: "#FFF3F0", color: "#FF7043", icon: "bicycle-outline" },
  delivered: { label: "Delivered", bg: "#E0F2F1", color: "#4DB6AC", icon: "checkmark-done-outline" },
  cancelled: { label: "Cancelled", bg: "#F5F5F5", color: "#757575", icon: "close-circle-outline" },
  return_requested: { label: "Return Requested", bg: "#FFF3E0", color: "#FF9800", icon: "return-up-back-outline" },
};

const TABS = ["Active", "Delivered", "Cancelled"];

export default function OrdersScreen() {
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState(0);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const filtered = MOCK_ORDERS.filter((o) => {
    const status = o.status as string;
    if (activeTab === 0) return !["delivered", "cancelled"].includes(status);
    if (activeTab === 1) return status === "delivered";
    return status === "cancelled";
  });

  const handleReorder = (order: typeof MOCK_ORDERS[0]) => {
    order.items.forEach((oi) => {
      addItem({
        product_id: oi.product.id,
        product_name: oi.product.name,
        product_image: oi.product.images[0],
        brand: oi.product.brand,
        price: oi.product.price,
        quantity: oi.quantity,
      });
    });
    Alert.alert("Added to Cart ✅", `${order.items.length} item(s) added to your cart`, [
      { text: "View Cart", onPress: () => router.push("/cart" as any) },
      { text: "Continue Shopping" },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Orders</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
            activeOpacity={0.8}
          >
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
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>No orders here</Text>
            <TouchableOpacity style={styles.shopBtn} onPress={() => router.push("/(tabs)/shop" as any)}>
              <Text style={styles.shopBtnText}>Start Shopping</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => {
          const statusInfo = STATUS_LABELS[item.status];
          return (
            <TouchableOpacity style={styles.orderCard} activeOpacity={0.88} onPress={() => router.push(`/order/${item.id}` as any)}>
              {/* Images row */}
              <View style={styles.imagesRow}>
                {item.items.slice(0, 3).map((oi) => (
                  <Image
                    key={oi.id}
                    source={{ uri: oi.product.images[0] }}
                    style={styles.thumbnail}
                    contentFit="cover"
                  />
                ))}
                {item.items.length > 3 && (
                  <View style={styles.moreItems}>
                    <Text style={styles.moreItemsText}>+{item.items.length - 3}</Text>
                  </View>
                )}
              </View>
              {/* Info */}
              <View style={styles.orderInfo}>
                <View style={styles.orderInfoRow}>
                  <Text style={styles.orderNum}>{item.order_number}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
                    <Ionicons name={statusInfo.icon as any} size={11} color={statusInfo.color} />
                    <Text style={[styles.statusText, { color: statusInfo.color }]}>{statusInfo.label}</Text>
                  </View>
                </View>
                <Text style={styles.orderDate}>{item.created_at}</Text>
                <Text style={styles.orderTotal}>₹{item.total.toLocaleString()} · {item.items.length} item{item.items.length > 1 ? "s" : ""}</Text>
              </View>
              {/* Actions */}
              <View style={styles.orderActions}>
                {["shipped", "out_for_delivery", "confirmed"].includes(item.status) && (
                  <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/tracking" as any)}>
                    <Ionicons name="navigate-outline" size={13} color="#FF7043" />
                    <Text style={styles.actionBtnText}>Track</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity style={[styles.actionBtn, styles.reorderBtn]} onPress={() => handleReorder(item)}>
                  <Ionicons name="repeat-outline" size={13} color="#263238" />
                  <Text style={styles.reorderText}>Reorder</Text>
                </TouchableOpacity>
                {item.status === "delivered" && (
                  <TouchableOpacity style={[styles.actionBtn, styles.rateBtn]} onPress={() => router.push("/review" as any)}>
                    <Ionicons name="star-outline" size={13} color="#4CAF50" />
                    <Text style={styles.rateBtnText}>Rate</Text>
                  </TouchableOpacity>
                )}
                {item.status === "delivered" && (
                  <TouchableOpacity style={[styles.actionBtn, styles.returnBtn]} onPress={() => router.push("/order-return" as any)}>
                    <Text style={styles.returnText}>Return</Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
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
  list: { padding: 12, gap: 10 },
  empty: { alignItems: "center", paddingTop: 60, gap: 8 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" },
  shopBtn: { marginTop: 12, backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12 },
  shopBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  orderCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  imagesRow: { flexDirection: "row", gap: 6 },
  thumbnail: { width: 56, height: 56, borderRadius: 10, backgroundColor: "#F5F5F5" },
  moreItems: { width: 56, height: 56, borderRadius: 10, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  moreItemsText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  orderInfo: { gap: 3 },
  orderInfoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  orderNum: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  statusText: { fontFamily: "Nunito_700Bold", fontSize: 11 },
  orderDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  orderTotal: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  orderActions: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  actionBtn: { flexDirection: "row", alignItems: "center", gap: 4, borderWidth: 1.5, borderColor: "#FF7043", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  actionBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  reorderBtn: { borderColor: "#EEEEEE" },
  reorderText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  rateBtn: { borderColor: "#4CAF50" },
  rateBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4CAF50" },
  returnBtn: { borderColor: "#EEEEEE" },
  returnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
});
