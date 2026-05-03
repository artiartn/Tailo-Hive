import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const FACILITIES = [
  { id: "f1", name: "PawHaven Pet Resort", rating: 4.9, reviews: 234, price: 799, per: "night", image: "https://picsum.photos/seed/boarding1/400/250", city: "Mumbai", distance: "3.2 km", amenities: ["AC rooms", "24/7 care", "Play area", "CCTV"] },
  { id: "f2", name: "FurBuddy Boarding", rating: 4.7, reviews: 156, price: 599, per: "night", image: "https://picsum.photos/seed/boarding2/400/250", city: "Mumbai", distance: "5.1 km", amenities: ["Outdoor play", "Grooming included", "Vet on call"] },
  { id: "f3", name: "Petopia Stay & Play", rating: 4.8, reviews: 312, price: 999, per: "night", image: "https://picsum.photos/seed/boarding3/400/250", city: "Mumbai", distance: "1.8 km", amenities: ["Luxury suites", "Pool", "Daily updates", "Home-cooked meals"] },
];

const UPCOMING_DATES = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    id: i,
    day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    num: d.getDate(),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
    full: d.toLocaleDateString("en-IN", { day: "numeric", month: "long" }),
  };
});

export default function BoardingScreen() {
  const insets = useSafeAreaInsets();
  const [checkIn, setCheckIn] = useState<number | null>(null);
  const [checkOut, setCheckOut] = useState<number | null>(null);
  const [showPicker, setShowPicker] = useState<"in" | "out" | null>(null);
  const [searched, setSearched] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const nights = checkIn !== null && checkOut !== null ? Math.max(1, checkOut - checkIn) : null;

  const handleSearch = () => {
    if (!checkIn || !checkOut) {
      Alert.alert("Select dates", "Please select check-in and check-out dates");
      return;
    }
    setSearched(true);
  };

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
            <TouchableOpacity style={styles.dateBox} onPress={() => setShowPicker("in")}>
              <Ionicons name="calendar-outline" size={20} color="#FF7043" />
              <View>
                <Text style={styles.dateLabel}>Check-in</Text>
                <Text style={[styles.datePick, checkIn !== null && { color: "#FF7043", fontFamily: "Nunito_700Bold" }]}>
                  {checkIn !== null ? UPCOMING_DATES[checkIn].full : "Select date"}
                </Text>
              </View>
            </TouchableOpacity>
            <View style={styles.dateDivider} />
            <TouchableOpacity style={styles.dateBox} onPress={() => setShowPicker("out")}>
              <Ionicons name="calendar-outline" size={20} color="#FF7043" />
              <View>
                <Text style={styles.dateLabel}>Check-out</Text>
                <Text style={[styles.datePick, checkOut !== null && { color: "#FF7043", fontFamily: "Nunito_700Bold" }]}>
                  {checkOut !== null ? UPCOMING_DATES[checkOut].full : "Select date"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          {nights && <Text style={styles.nightsText}>🌙 {nights} night{nights > 1 ? "s" : ""}</Text>}
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Ionicons name="search-outline" size={18} color="#FFFFFF" />
            <Text style={styles.searchBtnText}>Search Facilities</Text>
          </TouchableOpacity>
        </View>

        {/* Facilities */}
        {searched && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{FACILITIES.length} Facilities Near You</Text>
            <View style={styles.facilityList}>
              {FACILITIES.map((f) => (
                <View key={f.id} style={styles.facilityCard}>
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
                        <Text style={styles.facilityPrice}>₹{nights ? f.price * nights : f.price}</Text>
                        <Text style={styles.facilityPer}>{nights ? `for ${nights} nights` : `per ${f.per}`}</Text>
                      </View>
                      <TouchableOpacity style={styles.bookBtn} onPress={() => Alert.alert("Booking Confirmed! ✅", `${f.name} booked for ${nights ?? 1} night(s) from ${checkIn !== null ? UPCOMING_DATES[checkIn].full : ""} to ${checkOut !== null ? UPCOMING_DATES[checkOut].full : ""}`, [
                        { text: "View Bookings", onPress: () => router.push("/bookings" as any) },
                        { text: "OK" },
                      ])}>
                        <Text style={styles.bookBtnText}>Book Now</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {!searched && (
          <View style={{ alignItems: "center", paddingTop: 40, gap: 8 }}>
            <Text style={{ fontSize: 56 }}>🏠</Text>
            <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" }}>Select dates to find boarding</Text>
          </View>
        )}
      </ScrollView>

      {/* Date picker modal */}
      <Modal visible={showPicker !== null} animationType="slide" transparent onRequestClose={() => setShowPicker(null)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowPicker(null)} />
        <View style={[styles.pickerSheet, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 16 }]}>
          <View style={styles.pickerHandle} />
          <Text style={styles.pickerTitle}>{showPicker === "in" ? "Select Check-in Date" : "Select Check-out Date"}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, padding: 16 }}>
            {UPCOMING_DATES.map((d) => {
              const disabled = showPicker === "out" && checkIn !== null && d.id <= checkIn;
              const selected = showPicker === "in" ? checkIn === d.id : checkOut === d.id;
              return (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.calDateBtn, selected && styles.calDateBtnActive, disabled && styles.calDateBtnDisabled]}
                  onPress={() => {
                    if (disabled) return;
                    if (showPicker === "in") { setCheckIn(d.id); setCheckOut(null); }
                    else setCheckOut(d.id);
                    setShowPicker(null);
                  }}
                  disabled={disabled}
                >
                  <Text style={[styles.calDateDay, selected && { color: "#FFFFFF" }, disabled && { color: "#BDBDBD" }]}>{d.day}</Text>
                  <Text style={[styles.calDateNum, selected && { color: "#FFFFFF" }, disabled && { color: "#BDBDBD" }]}>{d.num}</Text>
                  <Text style={[styles.calDateMon, selected && { color: "#FFFFFF" }, disabled && { color: "#BDBDBD" }]}>{d.month}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </Modal>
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
  datePick: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A" },
  nightsText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4DB6AC", textAlign: "center" },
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
  modalOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  pickerSheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, maxHeight: "70%" },
  pickerHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 12 },
  pickerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 4 },
  calDateBtn: { width: 68, alignItems: "center", borderRadius: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA", gap: 2 },
  calDateBtnActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  calDateBtnDisabled: { backgroundColor: "#F5F5F5", borderColor: "#F5F5F5" },
  calDateDay: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  calDateNum: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  calDateMon: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#757575" },
});
