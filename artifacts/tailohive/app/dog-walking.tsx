import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const WALKERS = [
  { id: "w1", name: "Rahul Joshi", avatar: "https://picsum.photos/seed/walker1/100/100", rating: 4.9, reviews: 142, rate: 199, per: "walk", walks_done: 389, experience: "2 years", verified: true, bio: "Dog trainer certified. Loves big breeds. GPS-tracked walks with photo updates." },
  { id: "w2", name: "Priya Mehta", avatar: "https://picsum.photos/seed/walker2/100/100", rating: 4.8, reviews: 98, rate: 149, per: "walk", walks_done: 267, experience: "1.5 years", verified: true, bio: "Animal lover with 5 dogs at home. Gentle and patient with all breeds." },
  { id: "w3", name: "Ankit Singh", avatar: "https://picsum.photos/seed/walker3/100/100", rating: 4.7, reviews: 67, rate: 179, per: "walk", walks_done: 198, experience: "1 year", verified: false, bio: "Weekend walker with deep love for dogs. Consistent and reliable." },
];

const WALK_DURATIONS = [
  { id: "15min", label: "15 min", desc: "Quick potty walk", price_mult: 0.5 },
  { id: "30min", label: "30 min", desc: "Standard walk", price_mult: 1 },
  { id: "60min", label: "60 min", desc: "Extended walk", price_mult: 1.8 },
];

const UPCOMING_DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    id: i.toString(),
    day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    num: d.getDate(),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
  };
});

const SLOTS = ["07:00 AM", "08:00 AM", "09:00 AM", "05:00 PM", "06:00 PM", "07:00 PM"];

export default function DogWalkingScreen() {
  const insets = useSafeAreaInsets();
  const [selectedDuration, setSelectedDuration] = useState("30min");
  const [selectedWalker, setSelectedWalker] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const walker = WALKERS.find((w) => w.id === selectedWalker);
  const duration = WALK_DURATIONS.find((d) => d.id === selectedDuration);
  const price = walker ? Math.round(walker.rate * (duration?.price_mult ?? 1)) : 0;

  const handleBook = () => {
    if (!selectedWalker) { Alert.alert("Select a walker first"); return; }
    if (!selectedDate || !selectedSlot) { Alert.alert("Select date and time slot"); return; }
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      Alert.alert("Walk Booked! 🐕", `${walker?.name} will arrive at your address on ${UPCOMING_DATES.find(d => d.id === selectedDate)?.day} ${UPCOMING_DATES.find(d => d.id === selectedDate)?.num} at ${selectedSlot}.\n\nYou will receive live GPS updates during the walk.`, [
        { text: "View Bookings", onPress: () => router.push("/bookings" as any) },
        { text: "OK" },
      ]);
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Dog Walking</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 90 }}>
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
              <TouchableOpacity key={w.id} style={[styles.walkerCard, selectedWalker === w.id && styles.walkerCardActive]} onPress={() => setSelectedWalker(w.id)} activeOpacity={0.88}>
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
                  <Text style={styles.walkerBio} numberOfLines={2}>{w.bio}</Text>
                </View>
                <View style={styles.walkerRight}>
                  <Text style={styles.walkerRate}>₹{Math.round(w.rate * (duration?.price_mult ?? 1))}</Text>
                  <Text style={styles.walkerPer}>/{selectedDuration.replace("min", " min")}</Text>
                  <TouchableOpacity
                    style={styles.profileBtn}
                    onPress={() => router.push(`/walker-profile?walkerId=${w.id}` as any)}
                  >
                    <Text style={styles.profileBtnText}>Profile</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date + Time */}
        {selectedWalker && (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Select Date</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
                {UPCOMING_DATES.map((d) => (
                  <TouchableOpacity
                    key={d.id}
                    style={[styles.dateCard, selectedDate === d.id && styles.dateCardActive]}
                    onPress={() => setSelectedDate(d.id)}
                  >
                    <Text style={[styles.dateDay, selectedDate === d.id && { color: "#FF7043" }]}>{d.day}</Text>
                    <Text style={[styles.dateNum, selectedDate === d.id && { color: "#FF7043" }]}>{d.num}</Text>
                    <Text style={[styles.dateMon, selectedDate === d.id && { color: "#FF7043" }]}>{d.month}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
            {selectedDate && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Select Time</Text>
                <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
                  {SLOTS.map((slot) => (
                    <TouchableOpacity
                      key={slot}
                      style={[styles.slotBtn, selectedSlot === slot && styles.slotBtnActive]}
                      onPress={() => setSelectedSlot(slot)}
                    >
                      <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>{slot}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* Book bar */}
      {selectedWalker && (
        <View style={[styles.bookBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 8) }]}>
          <View>
            <Text style={styles.bookPrice}>₹{price}</Text>
            <Text style={styles.bookSub}>{walker?.name} · {selectedDuration.replace("min", " min")}</Text>
          </View>
          <TouchableOpacity style={[styles.bookBtn, booked && { opacity: 0.6 }]} onPress={handleBook} disabled={booked}>
            <Text style={styles.bookBtnText}>{booked ? "Booking..." : "Book Walk"}</Text>
          </TouchableOpacity>
        </View>
      )}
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
  walkerCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "flex-start", gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, borderWidth: 1.5, borderColor: "transparent" },
  walkerCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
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
  walkerBio: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", marginTop: 4 },
  walkerRight: { alignItems: "flex-end", gap: 4 },
  walkerRate: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  walkerPer: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  profileBtn: { backgroundColor: "#F5F5F5", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6, marginTop: 4 },
  profileBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238" },
  dateCard: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: "#EEEEEE", gap: 2 },
  dateCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  dateDay: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", textTransform: "uppercase" },
  dateNum: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  dateMon: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  slotBtn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FFFFFF" },
  slotBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  slotText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  slotTextActive: { color: "#FF7043" },
  bookBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  bookPrice: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  bookSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
