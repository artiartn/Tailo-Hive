import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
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
  { id: "chat", icon: "chatbubble-outline", label: "Chat" },
  { id: "video", icon: "videocam-outline", label: "Video" },
  { id: "call", icon: "call-outline", label: "Call" },
];

export default function VetConsultScreen() {
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState("chat");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Vet Consultation</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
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
          <View style={styles.typeRow}>
            {CONSULT_TYPES.map((t) => (
              <TouchableOpacity
                key={t.id}
                style={[styles.typeBtn, selectedType === t.id && styles.typeBtnActive]}
                onPress={() => setSelectedType(t.id)}
                activeOpacity={0.8}
              >
                <Ionicons name={t.icon as any} size={22} color={selectedType === t.id ? "#FF7043" : "#757575"} />
                <Text style={[styles.typeLabel, selectedType === t.id && styles.typeLabelActive]}>
                  {t.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Vets list */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Vets</Text>
          <View style={styles.vetsList}>
            {MOCK_VETS.map((vet) => (
              <TouchableOpacity key={vet.id} style={styles.vetCard} activeOpacity={0.88}>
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
                  {!vet.is_available_now && vet.next_available && (
                    <Text style={styles.nextAvail}>Next: {vet.next_available}</Text>
                  )}
                </View>
                <TouchableOpacity style={styles.bookBtn}>
                  <Text style={styles.bookBtnText}>{vet.is_available_now ? "Consult" : "Book"}</Text>
                </TouchableOpacity>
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
  banner: {
    backgroundColor: "#B2DFD8",
    margin: 16,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#263238" },
  bannerSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 4 },
  section: { paddingHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  typeRow: { flexDirection: "row", gap: 10 },
  typeBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    gap: 6,
    borderWidth: 1.5,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  typeBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  typeLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  typeLabelActive: { color: "#FF7043" },
  vetsList: { gap: 12 },
  vetCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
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
  nextAvail: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#FF9800", marginTop: 3 },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
