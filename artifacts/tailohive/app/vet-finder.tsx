import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const VETS = [
  { id: "v1", name: "Dr. Neha Kapoor", speciality: "General & Surgery", clinic: "PawCare Clinic", area: "Bandra West", distance: "1.2 km", rating: 4.9, reviews: 312, photo: "https://picsum.photos/seed/vet1/150/150", available: true, fee: 499, next_slot: "Today 2:00 PM", badges: ["5+ Years", "MBBS Vet"] },
  { id: "v2", name: "Dr. Rajan Mehta", speciality: "Dermatology & Nutrition", clinic: "AnimalCare Mumbai", area: "Andheri East", distance: "3.1 km", rating: 4.7, reviews: 198, photo: "https://picsum.photos/seed/vet2/150/150", available: true, fee: 349, next_slot: "Tomorrow 10:00 AM", badges: ["10+ Years"] },
  { id: "v3", name: "Dr. Priya Singh", speciality: "Exotic Pets & Birds", clinic: "ExoticPet Clinic", area: "Juhu", distance: "4.8 km", rating: 4.8, reviews: 145, photo: "https://picsum.photos/seed/vet3/150/150", available: false, fee: 599, next_slot: "May 5, 11:00 AM", badges: ["Exotic Specialist"] },
  { id: "v4", name: "Dr. Sameer Verma", speciality: "Orthopedics", clinic: "PetSurge Hospital", area: "Powai", distance: "6.2 km", rating: 4.6, reviews: 89, photo: "https://picsum.photos/seed/vet4/150/150", available: true, fee: 799, next_slot: "Today 5:00 PM", badges: ["Surgeon", "MS Vet"] },
];

const SPECIALITIES = ["All", "General", "Surgery", "Dermatology", "Nutrition", "Exotic", "Orthopedics"];

export default function VetFinderScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Find a Vet</Text>
        <TouchableOpacity style={styles.mapBtn}>
          <Ionicons name="map-outline" size={20} color="#FF7043" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={VETS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottomPad, gap: 12 }}
        ListHeaderComponent={
          <>
            {/* Search */}
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={18} color="#757575" />
              <TextInput style={styles.searchInput} placeholder="Search by name or clinic..." placeholderTextColor="#BDBDBD" value={search} onChangeText={setSearch} />
              <TouchableOpacity style={styles.locationBtn}>
                <Ionicons name="locate-outline" size={18} color="#FF7043" />
                <Text style={styles.locationBtnText}>Near Me</Text>
              </TouchableOpacity>
            </View>

            {/* Speciality filter */}
            <FlatList
              horizontal
              data={SPECIALITIES}
              keyExtractor={(i) => i}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.chip, filter === item && styles.chipActive]}
                  onPress={() => setFilter(item)}
                >
                  <Text style={[styles.chipText, filter === item && { color: "#FF7043" }]}>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <Text style={styles.count}>{VETS.length} vets found near you</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.vetCard} onPress={() => router.push("/vet-consult" as any)} activeOpacity={0.9}>
            <Image source={{ uri: item.photo }} style={styles.vetPhoto} contentFit="cover" />
            <View style={styles.vetInfo}>
              <View style={styles.vetTopRow}>
                <Text style={styles.vetName}>{item.name}</Text>
                <View style={[styles.availBadge, { backgroundColor: item.available ? "#E8F5E9" : "#EEEEEE" }]}>
                  <Text style={[styles.availText, { color: item.available ? "#4CAF50" : "#757575" }]}>
                    {item.available ? "Available" : "Busy"}
                  </Text>
                </View>
              </View>
              <Text style={styles.vetSpeciality}>{item.speciality}</Text>
              <Text style={styles.vetClinic}>{item.clinic} · {item.area}</Text>
              <View style={styles.vetBadges}>
                {item.badges.map((b) => (
                  <View key={b} style={styles.badge}>
                    <Text style={styles.badgeText}>{b}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.vetBottomRow}>
                <View style={styles.vetRating}>
                  <Ionicons name="star" size={13} color="#FFC107" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <Text style={styles.reviewText}>({item.reviews})</Text>
                </View>
                <View style={styles.distanceRow}>
                  <Ionicons name="location-outline" size={13} color="#757575" />
                  <Text style={styles.distanceText}>{item.distance}</Text>
                </View>
                <Text style={styles.fee}>₹{item.fee}</Text>
              </View>
              <View style={styles.slotRow}>
                <Ionicons name="time-outline" size={13} color="#4DB6AC" />
                <Text style={styles.slotText}>{item.next_slot}</Text>
                <TouchableOpacity style={styles.bookBtn} onPress={() => router.push("/vet-consult" as any)}>
                  <Text style={styles.bookBtnText}>Book</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  mapBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  searchBox: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#FFFFFF", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10, marginTop: 12 },
  searchInput: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A" },
  locationBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FFF3F0", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  locationBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  chipActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  chipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  count: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  vetCard: { backgroundColor: "#FFFFFF", borderRadius: 16, flexDirection: "row", overflow: "hidden", gap: 12, padding: 12 },
  vetPhoto: { width: 80, height: 80, borderRadius: 14, backgroundColor: "#F5F5F5" },
  vetInfo: { flex: 1, gap: 3 },
  vetTopRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  vetName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", flex: 1 },
  availBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  availText: { fontFamily: "Nunito_700Bold", fontSize: 10 },
  vetSpeciality: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#FF7043" },
  vetClinic: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  vetBadges: { flexDirection: "row", gap: 5 },
  badge: { backgroundColor: "#E0F2F1", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3 },
  badgeText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#4DB6AC" },
  vetBottomRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  vetRating: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  reviewText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  distanceRow: { flexDirection: "row", alignItems: "center", gap: 2, flex: 1 },
  distanceText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  fee: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  slotRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  slotText: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#4DB6AC", flex: 1 },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
