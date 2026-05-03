import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const WALKERS = [
  {
    id: "w1",
    name: "Rahul Joshi",
    avatar: "https://picsum.photos/seed/walker1/400/400",
    rating: 4.9,
    reviews: 142,
    rate: 199,
    walks_done: 389,
    experience: "2 years",
    verified: true,
    bio: "Certified dog trainer and passionate animal lover. I've walked everything from tiny Chihuahuas to giant Great Danes. I provide GPS-tracked walks with photo updates every 20 minutes so you can watch your pup's adventure in real time.",
    specialties: ["Big Breeds", "Puppies", "Reactive Dogs", "Multi-dog Walks"],
    certifications: ["Dog Trainer Cert. – CPDT-KA", "Pet First Aid Certified"],
    availability: ["Mon–Fri", "Weekends"],
    reviews_list: [
      { id: "r1", user: "Priya S.", avatar: "https://picsum.photos/seed/u1/80/80", rating: 5, text: "Rahul is absolutely amazing! My golden retriever Max loves his walks so much.", date: "Apr 28, 2026" },
      { id: "r2", user: "Ankit M.", avatar: "https://picsum.photos/seed/u2/80/80", rating: 5, text: "Very professional and reliable. Always sends photos and updates.", date: "Apr 20, 2026" },
      { id: "r3", user: "Sneha K.", avatar: "https://picsum.photos/seed/u3/80/80", rating: 4, text: "Bruno loves his walks with Rahul. Great communication!", date: "Apr 10, 2026" },
    ],
  },
  {
    id: "w2",
    name: "Priya Mehta",
    avatar: "https://picsum.photos/seed/walker2/400/400",
    rating: 4.8,
    reviews: 98,
    rate: 149,
    walks_done: 267,
    experience: "1.5 years",
    verified: true,
    bio: "Animal lover with 5 dogs of my own at home! I understand how much your fur baby means to you. Gentle, patient, and always punctual. I love connecting with dogs and making every walk an adventure.",
    specialties: ["Small Breeds", "Senior Dogs", "Anxious Dogs"],
    certifications: ["Pet First Aid Certified"],
    availability: ["Mon–Sat", "Morning & Evening"],
    reviews_list: [
      { id: "r1", user: "Ravi T.", avatar: "https://picsum.photos/seed/u4/80/80", rating: 5, text: "Priya is so gentle with my old Shih Tzu. He's always happy after his walks!", date: "Apr 25, 2026" },
      { id: "r2", user: "Meena R.", avatar: "https://picsum.photos/seed/u5/80/80", rating: 5, text: "Always on time, very caring. Highly recommend!", date: "Apr 15, 2026" },
    ],
  },
  {
    id: "w3",
    name: "Ankit Singh",
    avatar: "https://picsum.photos/seed/walker3/400/400",
    rating: 4.7,
    reviews: 67,
    rate: 179,
    walks_done: 198,
    experience: "1 year",
    verified: false,
    bio: "Weekend walker with deep love for dogs. Consistent, reliable, and great with all breeds. I treat every dog like my own!",
    specialties: ["All Breeds", "Weekend Walks"],
    certifications: [],
    availability: ["Weekends only"],
    reviews_list: [
      { id: "r1", user: "Kajal P.", avatar: "https://picsum.photos/seed/u6/80/80", rating: 5, text: "Reliable and kind. My dog Coco loves him!", date: "Apr 5, 2026" },
    ],
  },
];

export default function WalkerProfileScreen() {
  const { walkerId } = useLocalSearchParams<{ walkerId: string }>();
  const insets = useSafeAreaInsets();
  const walker = WALKERS.find((w) => w.id === walkerId) ?? WALKERS[0];
  const [booked, setBooked] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      Alert.alert("Booking Requested! 🐕", `Your booking request has been sent to ${walker.name}. They'll confirm within 30 minutes.`, [
        { text: "View Bookings", onPress: () => router.push("/bookings" as any) },
        { text: "OK" },
      ]);
    }, 1200);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 90 }}>
        {/* Hero image */}
        <View style={{ height: 280, position: "relative" }}>
          <Image source={{ uri: walker.avatar }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
          <LinearGradient colors={["transparent", "rgba(0,0,0,0.7)"]} style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 160 }} />
          <TouchableOpacity
            style={{ position: "absolute", top: topPad + 12, left: 16, width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" }}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <View style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <Text style={styles.walkerName}>{walker.name}</Text>
              {walker.verified && (
                <View style={{ backgroundColor: "#4CAF50", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, flexDirection: "row", alignItems: "center", gap: 3 }}>
                  <Ionicons name="shield-checkmark" size={12} color="#FFFFFF" />
                  <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFFFFF" }}>Verified</Text>
                </View>
              )}
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }}>
                <Text style={{ color: "#FFC107", fontSize: 14 }}>★</Text>
                <Text style={styles.ratingText}>{walker.rating}</Text>
                <Text style={{ color: "rgba(255,255,255,0.6)", fontFamily: "Nunito_400Regular", fontSize: 12 }}>({walker.reviews} reviews)</Text>
              </View>
              <Text style={{ color: "rgba(255,255,255,0.8)", fontFamily: "Nunito_400Regular", fontSize: 12 }}>· {walker.walks_done} walks done</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>₹{walker.rate}</Text>
            <Text style={styles.statLabel}>per walk</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{walker.walks_done}</Text>
            <Text style={styles.statLabel}>walks done</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{walker.experience}</Text>
            <Text style={styles.statLabel}>experience</Text>
          </View>
        </View>

        {/* Bio */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>About {walker.name.split(" ")[0]}</Text>
          <Text style={styles.bioText}>{walker.bio}</Text>
        </View>

        {/* Specialties */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Specialties</Text>
          <View style={styles.tagRow}>
            {walker.specialties.map((s) => (
              <View key={s} style={styles.tag}>
                <Text style={styles.tagText}>🐾 {s}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Certifications */}
        {walker.certifications.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Certifications</Text>
            {walker.certifications.map((c) => (
              <View key={c} style={styles.certRow}>
                <Ionicons name="ribbon-outline" size={16} color="#FF7043" />
                <Text style={styles.certText}>{c}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Availability */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Availability</Text>
          <View style={styles.tagRow}>
            {walker.availability.map((a) => (
              <View key={a} style={[styles.tag, { backgroundColor: "#E0F2F1" }]}>
                <Text style={[styles.tagText, { color: "#4DB6AC" }]}>📅 {a}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Reviews */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reviews</Text>
          {walker.reviews_list.map((r) => (
            <View key={r.id} style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <Image source={{ uri: r.avatar }} style={styles.reviewAvatar} contentFit="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewUser}>{r.user}</Text>
                  <Text style={styles.reviewDate}>{r.date}</Text>
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 2 }}>
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Text key={i} style={{ color: "#FFC107", fontSize: 12 }}>★</Text>
                  ))}
                </View>
              </View>
              <Text style={styles.reviewText}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Book button */}
      <View style={[styles.bookBar, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 8 }]}>
        <TouchableOpacity style={[styles.msgBtn]} onPress={() => Alert.alert("Message Walker", `Start a conversation with ${walker.name}`)}>
          <Ionicons name="chatbubble-outline" size={22} color="#FF7043" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.bookBtn, booked && { opacity: 0.6 }]} onPress={handleBook} disabled={booked}>
          <Text style={styles.bookBtnText}>{booked ? "Requesting..." : `Book ${walker.name.split(" ")[0]} — ₹${walker.rate}/walk`}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  walkerName: { fontFamily: "Fraunces_700Bold", fontSize: 26, color: "#FFFFFF" },
  ratingText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  statsCard: { flexDirection: "row", backgroundColor: "#FFFFFF", marginHorizontal: 16, marginTop: 12, borderRadius: 16, padding: 16, alignItems: "center" },
  statItem: { flex: 1, alignItems: "center", gap: 3 },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  statDivider: { width: 1, height: 36, backgroundColor: "#EEEEEE" },
  card: { backgroundColor: "#FFFFFF", marginHorizontal: 16, marginTop: 12, borderRadius: 16, padding: 16, gap: 10 },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A" },
  bioText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", lineHeight: 22 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: { backgroundColor: "#FFF3F0", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  tagText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  certRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  certText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238" },
  reviewItem: { borderTopWidth: 1, borderTopColor: "#F5F5F5", paddingTop: 12, gap: 6 },
  reviewHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  reviewAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F5F5F5" },
  reviewUser: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  reviewDate: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  reviewText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  bookBar: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  msgBtn: { width: 50, height: 50, borderRadius: 25, borderWidth: 1.5, borderColor: "#FF7043", alignItems: "center", justifyContent: "center" },
  bookBtn: { flex: 1, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
