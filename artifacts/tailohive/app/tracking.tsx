import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const TRACK_STEPS = [
  { label: "Order Placed", time: "May 1 · 10:30 AM", done: true, active: false },
  { label: "Confirmed", time: "May 1 · 11:00 AM", done: true, active: false },
  { label: "Packed & Shipped", time: "May 2 · 9:00 AM", done: true, active: false },
  { label: "In Transit", time: "May 2 · 4:00 PM", done: true, active: true },
  { label: "Out for Delivery", time: "Expected May 3", done: false, active: false },
  { label: "Delivered", time: "Expected May 3", done: false, active: false },
];

export default function TrackingScreen() {
  const insets = useSafeAreaInsets();
  const [awb, setAwb] = useState("TH000123456789");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Track Order</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {/* AWB Input */}
        <View style={styles.awbCard}>
          <Text style={styles.awbLabel}>AWB / Order Number</Text>
          <View style={styles.awbRow}>
            <TextInput
              style={styles.awbInput}
              value={awb}
              onChangeText={setAwb}
              placeholder="Enter AWB number"
              placeholderTextColor="#BDBDBD"
            />
            <TouchableOpacity style={styles.trackBtn}>
              <Text style={styles.trackBtnText}>Track</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Carrier info */}
        <View style={styles.carrierCard}>
          <View style={styles.carrierInfo}>
            <View style={styles.carrierIcon}>
              <Text style={{ fontSize: 22 }}>🚚</Text>
            </View>
            <View>
              <Text style={styles.carrierName}>Delhivery Express</Text>
              <Text style={styles.carrierAwb}>{awb}</Text>
            </View>
          </View>
          <View style={styles.etaBadge}>
            <Text style={styles.etaLabel}>Expected Delivery</Text>
            <Text style={styles.etaDate}>May 3, 2026</Text>
          </View>
        </View>

        {/* Live status */}
        <View style={styles.liveCard}>
          <View style={styles.liveHeader}>
            <View style={styles.liveDot} />
            <Text style={styles.liveTitle}>Current Status</Text>
          </View>
          <Text style={styles.liveStatus}>Package in transit from Delhi Hub</Text>
          <Text style={styles.liveLocation}>📍 Delhi Hub, Delhi — May 2, 4:00 PM</Text>
        </View>

        {/* Tracking timeline */}
        <View style={styles.timelineCard}>
          <Text style={styles.timelineTitle}>Tracking Updates</Text>
          {TRACK_STEPS.map((step, i) => (
            <View key={step.label} style={styles.timelineRow}>
              <View style={styles.timelineLeft}>
                <View style={[
                  styles.timelineDot,
                  step.done && styles.timelineDotDone,
                  step.active && styles.timelineDotActive,
                ]}>
                  {step.done && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
                  {step.active && <View style={styles.timelineActivePulse} />}
                </View>
                {i < TRACK_STEPS.length - 1 && (
                  <View style={[styles.timelineLine, step.done && styles.timelineLineDone]} />
                )}
              </View>
              <View style={styles.timelineContent}>
                <Text style={[styles.timelineLabel, step.active && { color: "#FF7043" }]}>{step.label}</Text>
                <Text style={styles.timelineTime}>{step.time}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  awbCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 10 },
  awbLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  awbRow: { flexDirection: "row", gap: 8 },
  awbInput: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A" },
  trackBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 16, justifyContent: "center" },
  trackBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  carrierCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 12 },
  carrierInfo: { flexDirection: "row", alignItems: "center", gap: 12 },
  carrierIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  carrierName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  carrierAwb: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  etaBadge: { backgroundColor: "#E0F2F1", borderRadius: 12, padding: 10 },
  etaLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#4DB6AC" },
  etaDate: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#4DB6AC" },
  liveCard: { backgroundColor: "#FFF3F0", borderRadius: 16, padding: 14, gap: 6 },
  liveHeader: { flexDirection: "row", alignItems: "center", gap: 8 },
  liveDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: "#FF7043" },
  liveTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  liveStatus: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  liveLocation: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  timelineCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14 },
  timelineTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 16 },
  timelineRow: { flexDirection: "row", gap: 14 },
  timelineLeft: { alignItems: "center", width: 24 },
  timelineDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: "#EEEEEE", alignItems: "center", justifyContent: "center" },
  timelineDotDone: { backgroundColor: "#4CAF50" },
  timelineDotActive: { backgroundColor: "#FF7043" },
  timelineActivePulse: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#FFFFFF" },
  timelineLine: { width: 2, flex: 1, backgroundColor: "#EEEEEE", marginTop: 2, marginBottom: 2, minHeight: 28 },
  timelineLineDone: { backgroundColor: "#4CAF50" },
  timelineContent: { flex: 1, paddingBottom: 20 },
  timelineLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  timelineTime: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
});
