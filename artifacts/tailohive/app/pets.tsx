import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PETS } from "@/data/mockData";

const SPECIES_EMOJI: Record<string, string> = { dog: "🐶", cat: "🐱", bird: "🐦", fish: "🐟", rabbit: "🐰", other: "🦎" };

export default function PetsScreen() {
  const insets = useSafeAreaInsets();
  const [pets, setPets] = useState(MOCK_PETS);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Pets</Text>
        <TouchableOpacity style={styles.addBtn}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.addText}>Add Pet</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={pets}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <TouchableOpacity style={styles.addCard}>
            <Ionicons name="add-circle-outline" size={28} color="#FF7043" />
            <Text style={styles.addCardText}>Add a New Pet</Text>
          </TouchableOpacity>
        }
        renderItem={({ item }) => (
          <View style={styles.petCard}>
            <View style={styles.petAvatarRing}>
              <Image source={{ uri: item.avatar_url }} style={styles.petAvatar} contentFit="cover" />
            </View>
            <View style={styles.petInfo}>
              <View style={styles.petNameRow}>
                <Text style={styles.petName}>{item.name}</Text>
                {item.is_primary && (
                  <View style={styles.primaryBadge}>
                    <Text style={styles.primaryText}>Primary</Text>
                  </View>
                )}
              </View>
              <Text style={styles.petBreed}>{SPECIES_EMOJI[item.species]} {item.breed}</Text>
              <Text style={styles.petAge}>{Math.floor((item.age_months ?? 0) / 12)} yrs · {item.weight_kg}kg</Text>
            </View>
            <View style={styles.petActions}>
              <TouchableOpacity style={styles.petActionBtn}>
                <Ionicons name="pencil-outline" size={18} color="#263238" />
              </TouchableOpacity>
              {!item.is_primary && (
                <TouchableOpacity style={styles.petActionBtn} onPress={() =>
                  setPets((p) => p.map((pp) => ({ ...pp, is_primary: pp.id === item.id })))
                }>
                  <Ionicons name="star-outline" size={18} color="#FF7043" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FF7043", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  addText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  list: { padding: 16, gap: 12 },
  petCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  petAvatarRing: { width: 60, height: 60, borderRadius: 30, borderWidth: 2.5, borderColor: "#FF7043", overflow: "hidden" },
  petAvatar: { width: "100%", height: "100%" },
  petInfo: { flex: 1 },
  petNameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  petName: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  primaryBadge: { backgroundColor: "#E0F2F1", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  primaryText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#4DB6AC" },
  petBreed: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  petAge: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", marginTop: 1 },
  petActions: { flexDirection: "column", gap: 8 },
  petActionBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  addCard: {
    borderWidth: 1.5,
    borderColor: "#FF7043",
    borderStyle: "dashed",
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFF3F0",
  },
  addCardText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
});
