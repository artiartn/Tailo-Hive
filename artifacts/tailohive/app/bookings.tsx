import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const TABS = ["Upcoming", "Completed", "Cancelled"];

const BOOKINGS = {
  upcoming: [
    { id: "b1", type: "Grooming", service: "Full Groom", pet: "Bruno", date: "May 5, 2026", time: "10:00 AM", provider: "PawSpa Studios", status: "Confirmed", price: 799, icon: "cut-outline", color: "#B2DFD8" },
    { id: "b2", type: "Vet Consult", service: "Video Consultation", pet: "Whiskers", date: "May 7, 2026", time: "2:00 PM", provider: "Dr. Neha Kapoor", status: "Confirmed", price: 499, icon: "videocam-outline", color: "#E3F2FD" },
    { id: "b3", type: "Dog Walking", service: "30 Min Walk", pet: "Bruno", date: "May 4, 2026", time: "6:00 AM", provider: "Rahul Joshi", status: "Confirmed", price: 199, icon: "footsteps-outline", color: "#FFF3F0" },
  ],
  completed: [
    { id: "b4", type: "Grooming", service: "Bath & Dry", pet: "Bruno", date: "Apr 20, 2026", time: "11:00 AM", provider: "PawSpa Studios", status: "Completed", price: 499, icon: "water-outline", color: "#B2DFD8" },
    { id: "b5", type: "Vet Consult", service: "Chat Consultation", pet: "Whiskers", date: "Apr 15, 2026", time: "3:00 PM", provider: "Dr. Rajan Mehta", status: "Completed", price: 299, icon: "chatbubble-outline", color: "#E3F2FD" },
  ],
  cancelled: [
    { id: "b6", type: "Boarding", service: "Overnight Stay", pet: "Bruno", date: "Apr 10, 2026", time: "Check-in: 6:00 PM", provider: "PawHaven Resort", status: "Cancelled", price: 799, icon: "home-outline", color: "#EEEEEE" },
  ],
};

export default function BookingsScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState(0);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;
  const bookings = BOOKINGS[TABS[activeTab].toLowerCase() as keyof typeof BOOKINGS] ?? [];

  const STATUS_COLOR: Record<string, string> = {
    Confirmed: "#4CAF50",
    Completed: "#4DB6AC",
    Cancelled: "#F44336",
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Bookings</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {bookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={{ fontSize: 56 }}>📅</Text>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptySub}>Book a grooming, vet, or walking session</Text>
          </View>
        ) : (
          bookings.map((b) => (
            <TouchableOpacity key={b.id} style={styles.bookingCard} activeOpacity={0.9}>
              <View style={[styles.bookingIconArea, { backgroundColor: b.color }]}>
                <Ionicons name={b.icon as any} size={24} color="#263238" />
              </View>
              <View style={styles.bookingInfo}>
                <View style={styles.bookingTopRow}>
                  <Text style={styles.bookingType}>{b.type}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: STATUS_COLOR[b.status] + "18" }]}>
                    <Text style={[styles.statusText, { color: STATUS_COLOR[b.status] }]}>{b.status}</Text>
                  </View>
                </View>
                <Text style={styles.bookingService}>{b.service}</Text>
                <View style={styles.bookingMeta}>
                  <Ionicons name="paw-outline" size={12} color="#757575" />
                  <Text style={styles.bookingPet}>{b.pet}</Text>
                  <Text style={styles.bookingDot}>·</Text>
                  <Text style={styles.bookingProvider}>{b.provider}</Text>
                </View>
                <View style={styles.bookingDateRow}>
                  <Ionicons name="calendar-outline" size={12} color="#757575" />
                  <Text style={styles.bookingDate}>{b.date} · {b.time}</Text>
                  <Text style={styles.bookingPrice}>₹{b.price}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}

        {/* Quick book */}
        <View style={styles.quickBookCard}>
          <Text style={styles.quickBookTitle}>Book a Service</Text>
          <View style={styles.quickBookGrid}>
            {[
              { label: "Grooming", icon: "cut-outline", route: "/grooming" },
              { label: "Vet", icon: "medical-outline", route: "/vet-consult" },
              { label: "Walking", icon: "footsteps-outline", route: "/dog-walking" },
              { label: "Boarding", icon: "home-outline", route: "/boarding" },
            ].map((s) => (
              <TouchableOpacity key={s.label} style={styles.quickBookBtn} onPress={() => router.push(s.route as any)}>
                <Ionicons name={s.icon as any} size={20} color="#FF7043" />
                <Text style={styles.quickBookLabel}>{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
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
  bookingCard: { backgroundColor: "#FFFFFF", borderRadius: 16, flexDirection: "row", overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  bookingIconArea: { width: 64, alignItems: "center", justifyContent: "center" },
  bookingInfo: { flex: 1, padding: 12, gap: 3 },
  bookingTopRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  bookingType: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", textTransform: "uppercase" },
  statusBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  statusText: { fontFamily: "Nunito_700Bold", fontSize: 10 },
  bookingService: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  bookingMeta: { flexDirection: "row", alignItems: "center", gap: 4 },
  bookingPet: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  bookingDot: { color: "#BDBDBD" },
  bookingProvider: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", flex: 1 },
  bookingDateRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  bookingDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", flex: 1 },
  bookingPrice: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  emptyState: { alignItems: "center", paddingVertical: 40, gap: 8 },
  emptyTitle: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#1A1A1A" },
  emptySub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  quickBookCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 12 },
  quickBookTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A" },
  quickBookGrid: { flexDirection: "row", gap: 10 },
  quickBookBtn: { flex: 1, alignItems: "center", gap: 6, backgroundColor: "#FFF3F0", borderRadius: 12, paddingVertical: 12 },
  quickBookLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
});
