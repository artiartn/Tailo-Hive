import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const BREEDS = [
  { id: "b1", name: "Golden Retriever", type: "Dog", size: "Large", energy: "High", image: "https://picsum.photos/seed/breed1/300/200", traits: ["Friendly", "Intelligent", "Devoted"], life_span: "10–12 yrs", shedding: "High" },
  { id: "b2", name: "Persian Cat", type: "Cat", size: "Medium", energy: "Low", image: "https://picsum.photos/seed/breed2/300/200", traits: ["Calm", "Affectionate", "Quiet"], life_span: "12–17 yrs", shedding: "High" },
  { id: "b3", name: "Labrador Retriever", type: "Dog", size: "Large", energy: "High", image: "https://picsum.photos/seed/breed3/300/200", traits: ["Outgoing", "Active", "Gentle"], life_span: "10–14 yrs", shedding: "Medium" },
  { id: "b4", name: "Beagle", type: "Dog", size: "Small", energy: "High", image: "https://picsum.photos/seed/breed4/300/200", traits: ["Curious", "Friendly", "Merry"], life_span: "13–16 yrs", shedding: "Low" },
  { id: "b5", name: "Siamese Cat", type: "Cat", size: "Small", energy: "High", image: "https://picsum.photos/seed/breed5/300/200", traits: ["Vocal", "Social", "Playful"], life_span: "15–20 yrs", shedding: "Low" },
  { id: "b6", name: "German Shepherd", type: "Dog", size: "Large", energy: "High", image: "https://picsum.photos/seed/breed6/300/200", traits: ["Loyal", "Confident", "Obedient"], life_span: "9–13 yrs", shedding: "High" },
];

const TYPES = ["All", "Dog", "Cat"];
const SIZES = ["All", "Small", "Medium", "Large"];

export default function BreedGuideScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [petType, setPetType] = useState("All");
  const [size, setSize] = useState("All");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  const CARD_W = (width - 44) / 2;

  const filtered = BREEDS.filter((b) => {
    if (petType !== "All" && b.type !== petType) return false;
    if (size !== "All" && b.size !== size) return false;
    if (search && !b.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const SHEDDING_COLOR: Record<string, string> = { High: "#F44336", Medium: "#FF9800", Low: "#4CAF50" };
  const ENERGY_COLOR: Record<string, string> = { High: "#F44336", Medium: "#FF9800", Low: "#4DB6AC" };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Breed Guide</Text>
      </View>

      <FlatList
        data={filtered}
        numColumns={2}
        key="breed-grid"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: bottomPad, gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Search */}
            <View style={styles.searchBox}>
              <Ionicons name="search-outline" size={18} color="#757575" />
              <TextInput style={styles.searchInput} placeholder="Search breeds..." placeholderTextColor="#BDBDBD" value={search} onChangeText={setSearch} />
            </View>

            {/* Type filter */}
            <View style={styles.filterRow}>
              {TYPES.map((t) => (
                <TouchableOpacity key={t} style={[styles.chip, petType === t && styles.chipActive]} onPress={() => setPetType(t)}>
                  <Text style={[styles.chipText, petType === t && { color: "#FF7043" }]}>{t === "Dog" ? "🐶 " : t === "Cat" ? "🐱 " : ""}{t}</Text>
                </TouchableOpacity>
              ))}
              <View style={styles.filterDivider} />
              {SIZES.map((s) => (
                <TouchableOpacity key={s} style={[styles.chip, size === s && styles.chipActive]} onPress={() => setSize(s)}>
                  <Text style={[styles.chipText, size === s && { color: "#FF7043" }]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.resultCount}>{filtered.length} breeds found</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.breedCard, { width: CARD_W }]} activeOpacity={0.9}>
            <Image source={{ uri: item.image }} style={styles.breedImg} contentFit="cover" />
            <View style={styles.typeBadge}>
              <Text style={styles.typeText}>{item.type === "Dog" ? "🐶" : "🐱"}</Text>
            </View>
            <View style={styles.breedInfo}>
              <Text style={styles.breedName}>{item.name}</Text>
              <Text style={styles.breedSize}>{item.size} · {item.life_span}</Text>
              <View style={styles.breedStats}>
                <View style={styles.breedStat}>
                  <Text style={styles.breedStatLabel}>Energy</Text>
                  <Text style={[styles.breedStatValue, { color: ENERGY_COLOR[item.energy] }]}>{item.energy}</Text>
                </View>
                <View style={styles.breedStat}>
                  <Text style={styles.breedStatLabel}>Shedding</Text>
                  <Text style={[styles.breedStatValue, { color: SHEDDING_COLOR[item.shedding] }]}>{item.shedding}</Text>
                </View>
              </View>
              <View style={styles.traitsRow}>
                {item.traits.slice(0, 2).map((t) => (
                  <View key={t} style={styles.trait}>
                    <Text style={styles.traitText}>{t}</Text>
                  </View>
                ))}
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
  searchBox: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#FFFFFF", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 12, marginTop: 12 },
  searchInput: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A" },
  filterRow: { flexDirection: "row", gap: 6, flexWrap: "wrap", alignItems: "center" },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  chipActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  chipText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#757575" },
  filterDivider: { width: 1, height: 20, backgroundColor: "#EEEEEE" },
  resultCount: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  breedCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  breedImg: { width: "100%", height: 110, backgroundColor: "#F5F5F5" },
  typeBadge: { position: "absolute", top: 8, right: 8, width: 28, height: 28, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.9)", alignItems: "center", justifyContent: "center" },
  typeText: { fontSize: 15 },
  breedInfo: { padding: 10, gap: 4 },
  breedName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  breedSize: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  breedStats: { flexDirection: "row", gap: 8 },
  breedStat: { flex: 1 },
  breedStatLabel: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#BDBDBD" },
  breedStatValue: { fontFamily: "Nunito_700Bold", fontSize: 11 },
  traitsRow: { flexDirection: "row", gap: 4 },
  trait: { backgroundColor: "#F5F5F5", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 3 },
  traitText: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575" },
});
