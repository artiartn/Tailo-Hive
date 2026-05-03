import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const FACILITIES = [
  { id: "f1", name: "PawHaven Pet Resort", rating: 4.9, reviews: 234, price: 799, per: "night", image: "https://picsum.photos/seed/boarding1/400/250", city: "Mumbai", distance: "3.2 km", amenities: ["AC rooms", "24/7 care", "Play area", "CCTV"] },
  { id: "f2", name: "FurBuddy Boarding", rating: 4.7, reviews: 156, price: 599, per: "night", image: "https://picsum.photos/seed/boarding2/400/250", city: "Mumbai", distance: "5.1 km", amenities: ["Outdoor play", "Grooming included", "Vet on call"] },
  { id: "f3", name: "Petopia Stay & Play", rating: 4.8, reviews: 312, price: 999, per: "night", image: "https://picsum.photos/seed/boarding3/400/250", city: "Mumbai", distance: "1.8 km", amenities: ["Luxury suites", "Pool", "Daily updates", "Home-cooked meals"] },
];

export default function BoardingScreen() {
  const insets = useSafeAreaInsets();
  const [selectedDates, setSelectedDates] = useState({ from: "", to: "" });
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Boarding</Text>
        <TouchableOpacity>
          <Ionicons name="filter-outline" size={22} color="#263238" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Date picker card */}
        <View style={styles.dateCard}>
          <Text style={styles.dateCardTitle}>When do you need boarding?</Text>
          <View style={styles.dateRow}>
            <TouchableOpacity style={styles.dateBox}>
              <Ionicons name="calendar-outline" size={20} color="#FF7043" />
              <View>
                <Text style={styles.dateLabel}>Check-in</Text>
                <Text style={styles.datePick}>Select date</Text>
              </View>
            </TouchableOpacity>
            <View style={styles.dateDivider} />
            <TouchableOpacity style={styles.dateBox}>
              <Ionicons name="calendar-outline" size={20} color="#FF7043" />
              <View>
                <Text style={styles.dateLabel}>Check-out</Text>
                <Text style={styles.datePick}>Select date</Text>
              </View>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.searchBtn}>
            <Ionicons name="search-outline" size={18} color="#FFFFFF" />
            <Text style={styles.searchBtnText}>Search Facilities</Text>
          </TouchableOpacity>
        </View>

        {/* Facilities */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{FACILITIES.length} Facilities Near You</Text>
          <View style={styles.facilityList}>
            {FACILITIES.map((f) => (
              <TouchableOpacity key={f.id} style={styles.facilityCard} activeOpacity={0.9}>
                <Image source={{ uri: f.image }} style={styles.facilityImg} contentFit="cover" />
                <View style={styles.facilityDistBadge}>
                  <Ionicons name="location-outline" size={12} color="#FFFFFF" />
                  <Text style={styles.facilityDist}>{f.distance}</Text>
                </View>
                <View style={styles.facilityInfo}>
                  <View style={styles.facilityNameRow}>
                    <Text style={styles.facilityName}>{f.name}</Text>
                    <View style={styles.ratingBadge}>
                      <Text style={styles.ratingStar}>★</Text>
                      <Text style={styles.ratingNum}>{f.rating}</Text>
                    </View>
                  </View>
                  <Text style={styles.facilityReviews}>{f.reviews} reviews</Text>
                  <View style={styles.amenitiesRow}>
                    {f.amenities.slice(0, 3).map((a) => (
                      <View key={a} style={styles.amenityBadge}>
                        <Text style={styles.amenityText}>{a}</Text>
                      </View>
                    ))}
                    {f.amenities.length > 3 && (
                      <Text style={styles.moreAmenities}>+{f.amenities.length - 3} more</Text>
                    )}
                  </View>
                  <View style={styles.facilityFooter}>
                    <View>
                      <Text style={styles.facilityPrice}>₹{f.price}</Text>
                      <Text style={styles.facilityPer}>per {f.per}</Text>
                    </View>
                    <TouchableOpacity style={styles.bookBtn}>
                      <Text style={styles.bookBtnText}>Book Now</Text>
                    </TouchableOpacity>
                  </View>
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
  dateCard: { backgroundColor: "#FFFFFF", margin: 16, borderRadius: 20, padding: 16, gap: 12 },
  dateCardTitle: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  dateRow: { flexDirection: "row", backgroundColor: "#F5F5F5", borderRadius: 14, overflow: "hidden" },
  dateBox: { flex: 1, flexDirection: "row", alignItems: "center", gap: 8, padding: 12 },
  dateDivider: { width: 1, backgroundColor: "#EEEEEE" },
  dateLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  datePick: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  searchBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  searchBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  facilityList: { gap: 16 },
  facilityCard: { backgroundColor: "#FFFFFF", borderRadius: 20, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 4 },
  facilityImg: { width: "100%", height: 180 },
  facilityDistBadge: { position: "absolute", top: 12, right: 12, flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "rgba(0,0,0,0.6)", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4 },
  facilityDist: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#FFFFFF" },
  facilityInfo: { padding: 14, gap: 6 },
  facilityNameRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  facilityName: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  ratingBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  ratingStar: { color: "#FFC107", fontSize: 12 },
  ratingNum: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  facilityReviews: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  amenitiesRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  amenityBadge: { backgroundColor: "#E0F2F1", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  amenityText: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#4DB6AC" },
  moreAmenities: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", alignSelf: "center" },
  facilityFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  facilityPrice: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FF7043" },
  facilityPer: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 20, paddingVertical: 12 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
