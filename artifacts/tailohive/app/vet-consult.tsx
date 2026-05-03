import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_VETS } from "@/data/mockData";

const CONSULT_TYPES = [
  { id: "chat", icon: "chatbubble-outline", label: "Chat", desc: "Text with vet" },
  { id: "video", icon: "videocam-outline", label: "Video Call", desc: "Face-to-face" },
  { id: "call", icon: "call-outline", label: "Phone Call", desc: "Voice only" },
  { id: "inperson", icon: "business-outline", label: "In-Person", desc: "Visit clinic" },
  { id: "home", icon: "home-outline", label: "Home Visit", desc: "Vet comes to you" },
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

const SLOTS = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"];

export default function VetConsultScreen() {
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState("video");
  const [selectedVet, setSelectedVet] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const vet = MOCK_VETS.find((v) => v.id === selectedVet);
  const isOnlineType = ["chat", "video", "call"].includes(selectedType);

  const handleBook = () => {
    if (!selectedVet) { Alert.alert("Select a vet first"); return; }
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      Alert.alert("Booking Confirmed! ✅", `Your ${CONSULT_TYPES.find(t => t.id === selectedType)?.label} consultation with ${vet?.name} is confirmed!\n\n${selectedDate && selectedSlot ? `Date: ${UPCOMING_DATES.find(d => d.id === selectedDate)?.day} ${UPCOMING_DATES.find(d => d.id === selectedDate)?.num} at ${selectedSlot}` : ""}`, [
        { text: "View My Bookings", onPress: () => router.push("/bookings" as any) },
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
        <Text style={styles.title}>Vet Consultation</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + (selectedVet ? 90 : 0) }}>
        {/* Banner */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>Talk to a Vet</Text>
            <Text style={styles.bannerSubtitle}>Expert advice from certified vets</Text>
          </View>
          <Text style={{ fontSize: 48 }}>🩺</Text>
        </View>

        {/* Consult type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Consultation Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {CONSULT_TYPES.map((t) => (
              <TouchableOpacity
                key={t.id}
                style={[styles.typeBtn, selectedType === t.id && styles.typeBtnActive]}
                onPress={() => setSelectedType(t.id)}
                activeOpacity={0.8}
              >
                <Ionicons name={t.icon as any} size={22} color={selectedType === t.id ? "#FF7043" : "#757575"} />
                <Text style={[styles.typeLabel, selectedType === t.id && styles.typeLabelActive]}>{t.label}</Text>
                <Text style={styles.typeDesc}>{t.desc}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* In-person clinic info */}
        {!isOnlineType && (
          <View style={[styles.clinicBanner, { marginHorizontal: 16, marginBottom: 16 }]}>
            <Ionicons name={selectedType === "home" ? "home-outline" : "location-outline"} size={20} color="#FF7043" />
            <View style={{ flex: 1 }}>
              <Text style={styles.clinicTitle}>{selectedType === "home" ? "Home Visit" : "Clinic Visit"}</Text>
              <Text style={styles.clinicSub}>{selectedType === "home" ? "Vet arrives at your registered address" : "Select a clinic near you · 3 clinics available"}</Text>
            </View>
          </View>
        )}

        {/* Vets list */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Vets</Text>
          <View style={styles.vetsList}>
            {MOCK_VETS.map((vet) => (
              <TouchableOpacity key={vet.id} style={[styles.vetCard, selectedVet === vet.id && styles.vetCardActive]} onPress={() => setSelectedVet(vet.id)} activeOpacity={0.88}>
                <Image source={{ uri: vet.avatar_url }} style={styles.vetAvatar} contentFit="cover" />
                <View style={styles.vetInfo}>
                  <View style={styles.vetNameRow}>
                    <Text style={styles.vetName}>{vet.name}</Text>
                    {vet.is_available_now && (
                      <View style={styles.onlineBadge}>
                        <View style={styles.onlineDot} />
                        <Text style={styles.onlineText}>Online</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.vetSpec}>{vet.specialization}</Text>
                  <View style={styles.vetMeta}>
                    <Text style={styles.star}>★</Text>
                    <Text style={styles.vetRating}>{vet.rating}</Text>
                    <Text style={styles.vetReviews}>({vet.review_count})</Text>
                    <Text style={styles.vetFee}> · ₹{vet.fee}/consult</Text>
                  </View>
                </View>
                <View style={[styles.selectCircle, selectedVet === vet.id && styles.selectCircleActive]}>
                  {selectedVet === vet.id && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date + Slot picker */}
        {selectedVet && (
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
                <View style={styles.slotsGrid}>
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
      {selectedVet && (
        <View style={[styles.bookBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bookTotal}>₹{vet?.fee ?? 0}</Text>
            <Text style={styles.bookSub}>{vet?.name} · {CONSULT_TYPES.find(t => t.id === selectedType)?.label}</Text>
          </View>
          <TouchableOpacity
            style={[styles.bookBtn, booked && { opacity: 0.6 }]}
            disabled={booked}
            onPress={handleBook}
          >
            <Text style={styles.bookBtnText}>{booked ? "Booking..." : vet?.is_available_now && isOnlineType ? "Consult Now" : "Book"}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  banner: { backgroundColor: "#B2DFD8", margin: 16, borderRadius: 20, padding: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#263238" },
  bannerSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 4 },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  typeBtn: { alignItems: "center", paddingVertical: 14, paddingHorizontal: 16, borderRadius: 16, backgroundColor: "#FFFFFF", gap: 4, borderWidth: 1.5, borderColor: "transparent", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1, minWidth: 90 },
  typeBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  typeLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#757575" },
  typeLabelActive: { color: "#FF7043" },
  typeDesc: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#BDBDBD" },
  clinicBanner: { backgroundColor: "#FFF3F0", borderRadius: 14, padding: 14, flexDirection: "row", gap: 10, alignItems: "center", borderWidth: 1, borderColor: "#FFCCBC" },
  clinicTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  clinicSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  vetsList: { gap: 12 },
  vetCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, borderWidth: 1.5, borderColor: "transparent" },
  vetCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  vetAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#F5F5F5" },
  vetInfo: { flex: 1 },
  vetNameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  vetName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  onlineBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#E8F5E9", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#4CAF50" },
  onlineText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#4CAF50" },
  vetSpec: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  vetMeta: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  star: { color: "#FFC107", fontSize: 12 },
  vetRating: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  vetReviews: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  vetFee: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  selectCircle: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: "#EEEEEE", alignItems: "center", justifyContent: "center" },
  selectCircleActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  dateCard: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: "#EEEEEE", gap: 2 },
  dateCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  dateDay: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", textTransform: "uppercase" },
  dateNum: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  dateMon: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  slotsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  slotBtn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FFFFFF" },
  slotBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  slotText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  slotTextActive: { color: "#FF7043" },
  bookBar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  bookTotal: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  bookSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
