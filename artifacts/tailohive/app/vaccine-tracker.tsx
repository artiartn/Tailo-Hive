import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const VACCINES = [
  { id: "v1", name: "Rabies", given: "Jan 15, 2026", next: "Jan 15, 2027", pet: "Bruno", status: "done", important: true },
  { id: "v2", name: "DHPP (Combination)", given: "Dec 10, 2025", next: "Dec 10, 2026", pet: "Bruno", status: "done", important: true },
  { id: "v3", name: "Bordetella", given: "Nov 5, 2025", next: "Nov 5, 2026", pet: "Bruno", status: "due_soon", important: false },
  { id: "v4", name: "Leptospirosis", given: "Oct 20, 2025", next: "Oct 20, 2026", pet: "Bruno", status: "due_soon", important: true },
  { id: "v5", name: "FVRCP (Combination)", given: "Feb 1, 2026", next: "Feb 1, 2027", pet: "Whiskers", status: "done", important: true },
  { id: "v6", name: "FeLV", given: "Jan 10, 2026", next: "Jan 10, 2027", pet: "Whiskers", status: "done", important: true },
];

const PET_FILTERS = ["All Pets", "Bruno", "Whiskers"];

export default function VaccineTrackerScreen() {
  const insets = useSafeAreaInsets();
  const [selectedPet, setSelectedPet] = useState("All Pets");
  const [showAdd, setShowAdd] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const filtered = selectedPet === "All Pets" ? VACCINES : VACCINES.filter((v) => v.pet === selectedPet);
  const dueSoon = filtered.filter((v) => v.status === "due_soon");

  const STATUS_MAP = {
    done: { label: "Up to Date", color: "#4CAF50", bg: "#E8F5E9" },
    due_soon: { label: "Due Soon", color: "#FF9800", bg: "#FFF3E0" },
    overdue: { label: "Overdue", color: "#F44336", bg: "#FFEBEE" },
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Vaccine Tracker</Text>
        <TouchableOpacity onPress={() => setShowAdd(true)} style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#FF7043" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {/* Alert */}
        {dueSoon.length > 0 && (
          <View style={styles.alertCard}>
            <Ionicons name="alert-circle-outline" size={22} color="#FF9800" />
            <View>
              <Text style={styles.alertTitle}>{dueSoon.length} vaccines due soon!</Text>
              <Text style={styles.alertSub}>Schedule vet visit to keep your pet protected</Text>
            </View>
          </View>
        )}

        {/* Pet filter */}
        <View style={styles.filterRow}>
          {PET_FILTERS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.filterChip, selectedPet === p && styles.filterChipActive]}
              onPress={() => setSelectedPet(p)}
            >
              <Text style={[styles.filterText, selectedPet === p && { color: "#FF7043" }]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Vaccine list */}
        <View style={styles.vaccineList}>
          {filtered.map((v) => {
            const s = STATUS_MAP[v.status as keyof typeof STATUS_MAP];
            return (
              <View key={v.id} style={styles.vaccineCard}>
                <View style={[styles.vaccineIcon, { backgroundColor: s.bg }]}>
                  <Ionicons name="shield-checkmark-outline" size={22} color={s.color} />
                </View>
                <View style={styles.vaccineInfo}>
                  <View style={styles.vaccineNameRow}>
                    <Text style={styles.vaccineName}>{v.name}</Text>
                    {v.important && <View style={styles.coreBadge}><Text style={styles.coreText}>Core</Text></View>}
                  </View>
                  <Text style={styles.vaccinePet}>🐾 {v.pet}</Text>
                  <Text style={styles.vaccineGiven}>Last: {v.given}</Text>
                  <Text style={[styles.vaccineNext, v.status === "due_soon" && { color: "#FF9800" }]}>
                    Next: {v.next}
                  </Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: s.bg }]}>
                  <Text style={[styles.statusText, { color: s.color }]}>{s.label}</Text>
                </View>
              </View>
            );
          })}
        </View>

        {/* Book vet */}
        <TouchableOpacity style={styles.bookVetCard} onPress={() => router.push("/vet-consult" as any)}>
          <View style={styles.bookVetLeft}>
            <Ionicons name="medkit-outline" size={24} color="#FF7043" />
            <View>
              <Text style={styles.bookVetTitle}>Schedule Vaccination</Text>
              <Text style={styles.bookVetSub}>Book a vet visit to administer vaccines</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  addBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  alertCard: { flexDirection: "row", alignItems: "flex-start", gap: 10, backgroundColor: "#FFF3E0", borderRadius: 14, padding: 12 },
  alertTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  alertSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  filterRow: { flexDirection: "row", gap: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  filterChipActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  filterText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  vaccineList: { gap: 10 },
  vaccineCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 12, flexDirection: "row", alignItems: "center", gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  vaccineIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  vaccineInfo: { flex: 1, gap: 2 },
  vaccineNameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  vaccineName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  coreBadge: { backgroundColor: "#E0F2F1", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  coreText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#4DB6AC" },
  vaccinePet: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  vaccineGiven: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  vaccineNext: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#4CAF50" },
  statusBadge: { borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, alignSelf: "flex-start" },
  statusText: { fontFamily: "Nunito_700Bold", fontSize: 11 },
  bookVetCard: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14 },
  bookVetLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  bookVetTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  bookVetSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
});
