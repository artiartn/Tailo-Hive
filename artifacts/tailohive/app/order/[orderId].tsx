import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_ORDERS } from "@/data/mockData";

const STEPS = [
  { label: "Order Placed", icon: "checkmark-circle" },
  { label: "Confirmed", icon: "shield-checkmark" },
  { label: "Shipped", icon: "car" },
  { label: "Out for Delivery", icon: "navigate" },
  { label: "Delivered", icon: "home" },
];

const STATUS_STEP: Record<string, number> = {
  pending: 0, confirmed: 1, shipped: 2, out_for_delivery: 3, delivered: 4,
};

export default function OrderDetailScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const insets = useSafeAreaInsets();
  const order = MOCK_ORDERS.find((o) => o.id === orderId) ?? MOCK_ORDERS[0];
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const currentStep = STATUS_STEP[order.status] ?? 4;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>{order.order_number}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tracking stepper */}
        <View style={styles.trackerCard}>
          <Text style={styles.trackerTitle}>Order Status</Text>
          {STEPS.map((step, i) => (
            <View key={step.label} style={styles.step}>
              <View style={styles.stepLeft}>
                <View style={[styles.stepCircle, i <= currentStep && styles.stepCircleActive]}>
                  <Ionicons name={step.icon as any} size={14} color={i <= currentStep ? "#FFFFFF" : "#BDBDBD"} />
                </View>
                {i < STEPS.length - 1 && (
                  <View style={[styles.stepLine, i < currentStep && styles.stepLineActive]} />
                )}
              </View>
              <Text style={[styles.stepLabel, i <= currentStep && styles.stepLabelActive]}>
                {step.label}
              </Text>
              {i === currentStep && (
                <Text style={styles.stepCurrent}>• Current</Text>
              )}
            </View>
          ))}
          {order.estimated_delivery && (
            <View style={styles.etaRow}>
              <Ionicons name="calendar-outline" size={16} color="#4DB6AC" />
              <Text style={styles.etaText}>Expected by {order.estimated_delivery}</Text>
            </View>
          )}
        </View>

        {/* Items */}
        <View style={styles.itemsCard}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          {order.items.map((oi) => (
            <View key={oi.id} style={styles.itemRow}>
              <Image source={{ uri: oi.product.images[0] }} style={styles.itemImg} contentFit="cover" />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={2}>{oi.product.name}</Text>
                <Text style={styles.itemPrice}>₹{oi.unit_price} × {oi.quantity}</Text>
              </View>
              <Text style={styles.itemTotal}>₹{oi.unit_price * oi.quantity}</Text>
            </View>
          ))}
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>
          {[
            { label: "Subtotal", value: `₹${order.total}` },
            { label: "Delivery", value: "FREE" },
            { label: "Total", value: `₹${order.total}`, bold: true },
          ].map((r) => (
            <View key={r.label} style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, r.bold && styles.summaryBold]}>{r.label}</Text>
              <Text style={[styles.summaryValue, r.bold && styles.summaryBold]}>{r.value}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        {order.status === "delivered" && (
          <View style={styles.actionsCard}>
            <TouchableOpacity style={styles.actionRow} activeOpacity={0.8}>
              <Ionicons name="star-outline" size={20} color="#FF7043" />
              <Text style={styles.actionText}>Rate & Review Products</Text>
              <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionRow} activeOpacity={0.8}>
              <Ionicons name="refresh-outline" size={20} color="#FF7043" />
              <Text style={styles.actionText}>Return / Exchange</Text>
              <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
            </TouchableOpacity>
          </View>
        )}
        <View style={{ height: 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#1A1A1A", flex: 1 },
  content: { padding: 12, gap: 12 },
  trackerCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16 },
  trackerTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 16 },
  step: { flexDirection: "row", alignItems: "flex-start", marginBottom: 0 },
  stepLeft: { alignItems: "center", width: 32, marginRight: 12 },
  stepCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#EEEEEE", alignItems: "center", justifyContent: "center" },
  stepCircleActive: { backgroundColor: "#FF7043" },
  stepLine: { width: 2, height: 24, backgroundColor: "#EEEEEE", marginTop: 2 },
  stepLineActive: { backgroundColor: "#FF7043" },
  stepLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#BDBDBD", paddingVertical: 4 },
  stepLabelActive: { color: "#1A1A1A" },
  stepCurrent: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043", marginLeft: 8, paddingVertical: 4 },
  etaRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12, backgroundColor: "#E0F2F1", borderRadius: 10, padding: 10 },
  etaText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4DB6AC" },
  itemsCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, gap: 12 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A" },
  itemRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  itemImg: { width: 56, height: 56, borderRadius: 10, backgroundColor: "#F5F5F5" },
  itemInfo: { flex: 1 },
  itemName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18 },
  itemPrice: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 3 },
  itemTotal: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  summaryCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, gap: 10 },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  summaryLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  summaryValue: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  summaryBold: { fontFamily: "Nunito_700Bold", color: "#1A1A1A", fontSize: 16 },
  actionsCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden" },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  actionText: { flex: 1, fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
});
