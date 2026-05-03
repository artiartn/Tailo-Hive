import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const WALKERS = [
  { id: "w1", name: "Rahul Joshi", avatar: "https://picsum.photos/seed/walker1/100/100", rating: 4.9, reviews: 142, rate: 199, per: "walk", walks_done: 389, experience: "2 years", verified: true },
  { id: "w2", name: "Priya Mehta", avatar: "https://picsum.photos/seed/walker2/100/100", rating: 4.8, reviews: 98, rate: 149, per: "walk", walks_done: 267, experience: "1.5 years", verified: true },
  { id: "w3", name: "Ankit Singh", avatar: "https://picsum.photos/seed/walker3/100/100", rating: 4.7, reviews: 67, rate: 179, per: "walk", walks_done: 198, experience: "1 year", verified: false },
];

const WALK_DURATIONS = [
  { id: "15min", label: "15 min", desc: "Quick potty walk" },
  { id: "30min", label: "30 min", desc: "Standard walk" },
  { id: "60min", label: "60 min", desc: "Extended walk" },
];

export default function DogWalkingScreen() {
  const insets = useSafeAreaInsets();
  const [selectedDuration, setSelectedDuration] = useState("30min");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Dog Walking</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={{ fontSize: 48 }}>🦮</Text>
          <View>
            <Text style={styles.heroTitle}>Find a Dog Walker</Text>
            <Text style={styles.heroSubtitle}>GPS-tracked walks, real-time updates</Text>
          </View>
        </View>

        {/* Duration */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Walk Duration</Text>
          <View style={styles.durationRow}>
            {WALK_DURATIONS.map((d) => (
              <TouchableOpacity
                key={d.id}
                style={[styles.durationCard, selectedDuration === d.id && styles.durationCardActive]}
                onPress={() => setSelectedDuration(d.id)}
                activeOpacity={0.8}
              >
                <Text style={[styles.durationLabel, selectedDuration === d.id && { color: "#FF7043" }]}>{d.label}</Text>
                <Text style={styles.durationDesc}>{d.desc}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Features */}
        <View style={styles.featuresCard}>
          {[
            { icon: "navigate-outline", label: "GPS Tracked" },
            { icon: "camera-outline", label: "Photo Updates" },
            { icon: "shield-checkmark-outline", label: "Insured Walker" },
          ].map((f) => (
            <View key={f.label} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name={f.icon as any} size={18} color="#4DB6AC" />
              </View>
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>

        {/* Walkers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Walkers</Text>
          <View style={styles.walkerList}>
            {WALKERS.map((w) => (
              <TouchableOpacity key={w.id} style={styles.walkerCard} activeOpacity={0.88}>
                <View style={styles.walkerLeft}>
                  <Image source={{ uri: w.avatar }} style={styles.walkerAvatar} contentFit="cover" />
                  {w.verified && (
                    <View style={styles.verifiedBadge}>
                      <Ionicons name="shield-checkmark" size={12} color="#FFFFFF" />
                    </View>
                  )}
                </View>
                <View style={styles.walkerInfo}>
                  <Text style={styles.walkerName}>{w.name}</Text>
                  <View style={styles.walkerStats}>
                    <Text style={styles.star}>★</Text>
                    <Text style={styles.walkerRating}>{w.rating}</Text>
                    <Text style={styles.walkerReviews}>({w.reviews})</Text>
                    <Text style={styles.walkerWalks}> · {w.walks_done} walks</Text>
                  </View>
                  <Text style={styles.walkerExp}>{w.experience} experience</Text>
                </View>
                <View style={styles.walkerRight}>
                  <Text style={styles.walkerRate}>₹{w.rate}</Text>
                  <Text style={styles.walkerPer}>/{w.per}</Text>
                  <TouchableOpacity style={styles.bookBtn}>
                    <Text style={styles.bookBtnText}>Book</Text>
                  </TouchableOpacity>
                </View>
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
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#FFF3F0", margin: 16, borderRadius: 20, padding: 20 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  heroSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  durationRow: { flexDirection: "row", gap: 10 },
  durationCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, alignItems: "center", gap: 4, borderWidth: 1.5, borderColor: "transparent" },
  durationCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  durationLabel: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#263238" },
  durationDesc: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", textAlign: "center" },
  featuresCard: { flexDirection: "row", backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 16, padding: 14, marginBottom: 16, justifyContent: "space-around" },
  featureItem: { alignItems: "center", gap: 6 },
  featureIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#E0F2F1", alignItems: "center", justifyContent: "center" },
  featureLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238" },
  walkerList: { gap: 12 },
  walkerCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  walkerLeft: { position: "relative" },
  walkerAvatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#F5F5F5" },
  verifiedBadge: { position: "absolute", bottom: 0, right: 0, width: 18, height: 18, borderRadius: 9, backgroundColor: "#4CAF50", alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "#FFFFFF" },
  walkerInfo: { flex: 1 },
  walkerName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  walkerStats: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  star: { color: "#FFC107", fontSize: 12 },
  walkerRating: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  walkerReviews: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  walkerWalks: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  walkerExp: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  walkerRight: { alignItems: "flex-end", gap: 4 },
  walkerRate: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  walkerPer: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
