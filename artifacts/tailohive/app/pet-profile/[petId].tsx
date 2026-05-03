import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PETS } from "@/data/mockData";

const HEALTH_RECORDS = [
  { id: "h1", type: "Vaccination", name: "Rabies Vaccine", date: "Jan 15, 2026", next_due: "Jan 15, 2027", vet: "Dr. Neha Kapoor", status: "Done" },
  { id: "h2", type: "Deworming", name: "Heartgard Plus", date: "Mar 1, 2026", next_due: "Jun 1, 2026", vet: "Dr. Rajan Mehta", status: "Done" },
  { id: "h3", type: "Vaccination", name: "DHPP Booster", date: "Dec 10, 2025", next_due: "Dec 10, 2026", vet: "Dr. Neha Kapoor", status: "Due Soon" },
];

const TABS = ["Overview", "Health", "Diet", "Gallery"];

export default function PetProfileScreen() {
  const { petId } = useLocalSearchParams<{ petId: string }>();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState(0);
  const pet = MOCK_PETS.find((p) => p.id === petId) ?? MOCK_PETS[0];
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      {/* Hero */}
      <View style={[styles.heroArea, { paddingTop: topPad }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.editBtn}>
          <Ionicons name="create-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Image source={{ uri: (pet as any).photo_url ?? pet.avatar_url }} style={styles.heroImg} contentFit="cover" />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.petName}>{pet.name}</Text>
          <Text style={styles.petBreed}>{pet.breed} · {Math.floor(pet.age_months / 12)}y {pet.age_months % 12}m</Text>
        </View>
      </View>

      {/* Quick stats */}
      <View style={styles.statsRow}>
        {[
          { label: "Weight", value: `${pet.weight_kg} kg` },
          { label: "Gender", value: (pet as any).gender ?? "Unknown" },
          { label: "Color", value: (pet as any).color ?? "Mixed" },
        ].map((s) => (
          <View key={s.label} style={styles.statCard}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {activeTab === 0 && (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>About {pet.name}</Text>
              {[
                { label: "Microchip", value: (pet as any).microchip_id || "Not registered" },
                { label: "Insurance", value: (pet as any).insurance_status ?? "None" },
                { label: "Neutered/Spayed", value: (pet as any).is_neutered ? "Yes" : "No" },
                { label: "Allergies", value: (pet as any).allergies?.join(", ") || "None" },
                { label: "Special Notes", value: (pet as any).special_notes || "—" },
              ].map((r) => (
                <View key={r.label} style={styles.infoRow}>
                  <Text style={styles.infoLabel}>{r.label}</Text>
                  <Text style={styles.infoValue}>{r.value}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/vet-consult" as any)}>
              <Ionicons name="medical-outline" size={22} color="#FF7043" />
              <View style={{ flex: 1 }}>
                <Text style={styles.actionTitle}>Book Vet Appointment</Text>
                <Text style={styles.actionSub}>Next checkup due in 2 weeks</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard} onPress={() => router.push("/grooming" as any)}>
              <Ionicons name="cut-outline" size={22} color="#4DB6AC" />
              <View style={{ flex: 1 }}>
                <Text style={styles.actionTitle}>Schedule Grooming</Text>
                <Text style={styles.actionSub}>Last groomed 3 weeks ago</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
            </TouchableOpacity>
          </>
        )}

        {activeTab === 1 && (
          <View style={styles.healthCard}>
            <Text style={styles.infoTitle}>Health Records</Text>
            {HEALTH_RECORDS.map((r) => (
              <View key={r.id} style={styles.healthRecord}>
                <View style={styles.healthRecordLeft}>
                  <View style={[styles.healthDot, { backgroundColor: r.status === "Done" ? "#4CAF50" : "#FF9800" }]} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.healthNameRow}>
                    <Text style={styles.healthName}>{r.name}</Text>
                    <View style={[styles.healthStatus, { backgroundColor: r.status === "Done" ? "#E8F5E9" : "#FFF3E0" }]}>
                      <Text style={[styles.healthStatusText, { color: r.status === "Done" ? "#4CAF50" : "#FF9800" }]}>{r.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.healthType}>{r.type} · {r.vet}</Text>
                  <Text style={styles.healthDate}>Done: {r.date}</Text>
                  <Text style={styles.healthNext}>Next: {r.next_due}</Text>
                </View>
              </View>
            ))}
            <TouchableOpacity style={styles.addRecordBtn}>
              <Ionicons name="add-circle-outline" size={18} color="#FF7043" />
              <Text style={styles.addRecordText}>Add Health Record</Text>
            </TouchableOpacity>
          </View>
        )}

        {activeTab === 2 && (
          <View style={styles.dietCard}>
            <Text style={styles.infoTitle}>Diet Plan</Text>
            {[
              { meal: "Morning", time: "7:00 AM", food: "Royal Canin Adult", amount: "150g", icon: "☀️" },
              { meal: "Afternoon", time: "1:00 PM", food: "Homemade (boiled chicken + rice)", amount: "200g", icon: "🌤️" },
              { meal: "Evening", time: "7:00 PM", food: "Royal Canin Adult", amount: "150g", icon: "🌙" },
              { meal: "Snack", time: "4:00 PM", food: "Training treats", amount: "20g", icon: "🍖" },
            ].map((m) => (
              <View key={m.meal} style={styles.mealRow}>
                <Text style={{ fontSize: 24 }}>{m.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.mealName}>{m.meal} · {m.time}</Text>
                  <Text style={styles.mealFood}>{m.food}</Text>
                </View>
                <Text style={styles.mealAmount}>{m.amount}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 3 && (
          <View style={styles.galleryGrid}>
            {Array.from({ length: 9 }, (_, i) => (
              <Image key={i} source={{ uri: `https://picsum.photos/seed/pet${i}${pet.id}/200/200` }} style={styles.galleryImg} contentFit="cover" />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  heroArea: { height: 240, backgroundColor: "#263238", position: "relative", overflow: "hidden" },
  heroImg: { position: "absolute", width: "100%", height: "100%" },
  heroOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, height: 120, backgroundColor: "rgba(38,50,56,0.7)" },
  heroContent: { position: "absolute", bottom: 16, left: 16 },
  backBtn: { position: "absolute", top: 12, left: 16, zIndex: 10, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" },
  editBtn: { position: "absolute", top: 12, right: 16, zIndex: 10, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" },
  petName: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#FFFFFF" },
  petBreed: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "rgba(255,255,255,0.85)", marginTop: 2 },
  statsRow: { flexDirection: "row", backgroundColor: "#FFFFFF", marginHorizontal: 16, marginTop: -16, borderRadius: 16, padding: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 4 },
  statCard: { flex: 1, alignItems: "center", gap: 2 },
  statValue: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  tabRow: { flexDirection: "row", backgroundColor: "#FFFFFF", marginTop: 12, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", borderBottomWidth: 2.5, borderBottomColor: "transparent" },
  tabActive: { borderBottomColor: "#FF7043" },
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  tabTextActive: { color: "#FF7043" },
  infoCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  infoTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  infoLabel: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  infoValue: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", flex: 1, textAlign: "right" },
  actionCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  actionTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  actionSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  healthCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  healthRecord: { flexDirection: "row", gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  healthRecordLeft: { alignItems: "center", paddingTop: 4 },
  healthDot: { width: 10, height: 10, borderRadius: 5 },
  healthNameRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 2 },
  healthName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  healthStatus: { borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3 },
  healthStatusText: { fontFamily: "Nunito_700Bold", fontSize: 10 },
  healthType: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginBottom: 2 },
  healthDate: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  healthNext: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#FF9800", marginTop: 2 },
  addRecordBtn: { flexDirection: "row", alignItems: "center", gap: 6, justifyContent: "center", paddingTop: 14, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  addRecordText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  dietCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14 },
  mealRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  mealName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  mealFood: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  mealAmount: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  galleryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 4 },
  galleryImg: { width: "31.5%", aspectRatio: 1, borderRadius: 10, backgroundColor: "#F5F5F5" },
});
