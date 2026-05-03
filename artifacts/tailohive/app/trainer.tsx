import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const TRAINERS = [
  { id: "t1", name: "Arjun Patel", speciality: "Basic Obedience & AKC CGC", experience: "8 years", photo: "https://picsum.photos/seed/trainer1/150/150", rating: 4.9, reviews: 287, area: "Bandra, Mumbai", price: 799, per: "session", badge: "Certified", available_days: "Mon–Sat" },
  { id: "t2", name: "Meera Nair", speciality: "Puppy Training & Socialisation", experience: "5 years", photo: "https://picsum.photos/seed/trainer2/150/150", rating: 4.8, reviews: 164, area: "Andheri, Mumbai", price: 599, per: "session", badge: "Puppy Expert", available_days: "Tue–Sun" },
  { id: "t3", name: "Vikram Rao", speciality: "Agility & Advanced Commands", experience: "12 years", photo: "https://picsum.photos/seed/trainer3/150/150", rating: 4.7, reviews: 421, area: "Powai, Mumbai", price: 999, per: "session", badge: "Pro Trainer", available_days: "Mon–Fri" },
];

const PROGRAMS = [
  { name: "Puppy Starter", duration: "4 weeks", sessions: 8, price: 3999, icon: "🐶" },
  { name: "Basic Obedience", duration: "6 weeks", sessions: 12, price: 5999, icon: "🏆" },
  { name: "Advanced Training", duration: "8 weeks", sessions: 16, price: 9999, icon: "🎯" },
];

export default function TrainerScreen() {
  const insets = useSafeAreaInsets();
  const [view, setView] = useState<"trainers" | "programs">("trainers");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Dog Trainers</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={{ fontSize: 48 }}>🎓</Text>
          <View>
            <Text style={styles.heroTitle}>Train Your Dog{"\n"}Like a Pro</Text>
            <Text style={styles.heroSub}>Certified trainers at your doorstep</Text>
          </View>
        </View>

        {/* Toggle */}
        <View style={styles.toggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, view === "trainers" && styles.toggleBtnActive]}
            onPress={() => setView("trainers")}
          >
            <Text style={[styles.toggleText, view === "trainers" && styles.toggleTextActive]}>Find a Trainer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, view === "programs" && styles.toggleBtnActive]}
            onPress={() => setView("programs")}
          >
            <Text style={[styles.toggleText, view === "programs" && styles.toggleTextActive]}>Programs</Text>
          </TouchableOpacity>
        </View>

        <View style={{ paddingHorizontal: 16, gap: 12, marginTop: 12 }}>
          {view === "trainers" && TRAINERS.map((t) => (
            <View key={t.id} style={styles.trainerCard}>
              <Image source={{ uri: t.photo }} style={styles.trainerPhoto} contentFit="cover" />
              <View style={styles.trainerInfo}>
                <View style={styles.nameRow}>
                  <Text style={styles.trainerName}>{t.name}</Text>
                  <View style={styles.certBadge}>
                    <Text style={styles.certText}>{t.badge}</Text>
                  </View>
                </View>
                <Text style={styles.speciality}>{t.speciality}</Text>
                <Text style={styles.experience}>{t.experience} experience</Text>
                <View style={styles.trainerMeta}>
                  <Ionicons name="star" size={13} color="#FFC107" />
                  <Text style={styles.ratingText}>{t.rating}</Text>
                  <Text style={styles.reviewText}>({t.reviews})</Text>
                  <Text style={styles.metaDot}>·</Text>
                  <Ionicons name="location-outline" size={12} color="#757575" />
                  <Text style={styles.areaText}>{t.area}</Text>
                </View>
                <View style={styles.trainerBottom}>
                  <View>
                    <Text style={styles.price}>₹{t.price}</Text>
                    <Text style={styles.per}>per {t.per}</Text>
                  </View>
                  <Text style={styles.days}>{t.available_days}</Text>
                  <TouchableOpacity style={styles.bookBtn}>
                    <Text style={styles.bookBtnText}>Book</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}

          {view === "programs" && PROGRAMS.map((p) => (
            <View key={p.name} style={styles.programCard}>
              <Text style={{ fontSize: 40 }}>{p.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.programName}>{p.name}</Text>
                <Text style={styles.programMeta}>{p.duration} · {p.sessions} sessions</Text>
              </View>
              <View style={styles.programRight}>
                <Text style={styles.programPrice}>₹{p.price.toLocaleString()}</Text>
                <TouchableOpacity style={styles.enrollBtn}>
                  <Text style={styles.enrollText}>Enroll</Text>
                </TouchableOpacity>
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
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#E0F2F1", margin: 16, borderRadius: 20, padding: 20 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#263238" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  toggle: { flexDirection: "row", marginHorizontal: 16, backgroundColor: "#EEEEEE", borderRadius: 14, padding: 3 },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: "center" },
  toggleBtnActive: { backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  toggleText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  toggleTextActive: { color: "#FF7043" },
  trainerCard: { backgroundColor: "#FFFFFF", borderRadius: 16, flexDirection: "row", padding: 12, gap: 12 },
  trainerPhoto: { width: 80, height: 80, borderRadius: 14, backgroundColor: "#F5F5F5" },
  trainerInfo: { flex: 1, gap: 3 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  trainerName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", flex: 1 },
  certBadge: { backgroundColor: "#E8F5E9", borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3 },
  certText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#4CAF50" },
  speciality: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#FF7043" },
  experience: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  trainerMeta: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  reviewText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  metaDot: { color: "#BDBDBD", marginHorizontal: 2 },
  areaText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  trainerBottom: { flexDirection: "row", alignItems: "center", gap: 8 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  per: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#757575" },
  days: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 7 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  programCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  programName: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#1A1A1A" },
  programMeta: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  programRight: { alignItems: "flex-end", gap: 6 },
  programPrice: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  enrollBtn: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 7 },
  enrollText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
