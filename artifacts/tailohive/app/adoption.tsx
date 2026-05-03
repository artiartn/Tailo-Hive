import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const PETS_FOR_ADOPTION = [
  { id: "a1", name: "Charlie", breed: "Beagle Mix", age: "8 months", gender: "Male", image: "https://picsum.photos/seed/adopt1/300/300", shelter: "Happy Paws Shelter", location: "Andheri, Mumbai", vaccinated: true, neutered: false, description: "Charlie is a playful and friendly puppy looking for his forever home." },
  { id: "a2", name: "Luna", breed: "Persian Mix", age: "2 years", gender: "Female", image: "https://picsum.photos/seed/adopt2/300/300", shelter: "Cat Haven", location: "Bandra, Mumbai", vaccinated: true, neutered: true, description: "Luna is a calm and affectionate cat who loves cuddles and indoor life." },
  { id: "a3", name: "Rocky", breed: "German Shepherd", age: "3 years", gender: "Male", image: "https://picsum.photos/seed/adopt3/300/300", shelter: "SPCA Mumbai", location: "Powai, Mumbai", vaccinated: true, neutered: true, description: "Rocky is a trained, loyal dog great with families. He knows basic commands." },
  { id: "a4", name: "Mimi", breed: "Indie Cat", age: "5 months", gender: "Female", image: "https://picsum.photos/seed/adopt4/300/300", shelter: "Stray Aid", location: "Malad, Mumbai", vaccinated: false, neutered: false, description: "Tiny Mimi was rescued from the streets. She's curious and loves to play." },
];

const FILTERS = ["All", "Dogs", "Cats", "Others"];

export default function AdoptionScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("All");
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Adoption</Text>
        <Ionicons name="search-outline" size={22} color="#263238" />
      </View>

      <FlatList
        data={PETS_FOR_ADOPTION}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        ListHeaderComponent={
          <>
            {/* Hero */}
            <View style={styles.hero}>
              <Text style={styles.heroEmoji}>🐾</Text>
              <View>
                <Text style={styles.heroTitle}>Find Your{"\n"}Perfect Companion</Text>
                <Text style={styles.heroSub}>Give a pet a forever home</Text>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
              {[["120+", "Pets Available"], ["95%", "Happy Adoptions"], ["50+", "Partner Shelters"]].map(([v, l]) => (
                <View key={l} style={styles.statCard}>
                  <Text style={styles.statValue}>{v}</Text>
                  <Text style={styles.statLabel}>{l}</Text>
                </View>
              ))}
            </View>

            {/* Filter row */}
            <View style={styles.filterRow}>
              {FILTERS.map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                  onPress={() => setActiveFilter(f)}
                >
                  <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>{PETS_FOR_ADOPTION.length} Pets Looking for a Home</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.petCard}>
            <View style={styles.petImageArea}>
              <Image source={{ uri: item.image }} style={styles.petImage} contentFit="cover" />
              <TouchableOpacity style={styles.likeBtn} onPress={() => toggleLike(item.id)}>
                <Ionicons name={liked.has(item.id) ? "heart" : "heart-outline"} size={20} color={liked.has(item.id) ? "#F44336" : "#FFFFFF"} />
              </TouchableOpacity>
              <View style={styles.genderBadge}>
                <Ionicons name={item.gender === "Male" ? "male" : "female"} size={14} color="#FFFFFF" />
              </View>
            </View>
            <View style={styles.petInfo}>
              <View style={styles.petNameRow}>
                <Text style={styles.petName}>{item.name}</Text>
                <Text style={styles.petAge}>{item.age}</Text>
              </View>
              <Text style={styles.petBreed}>{item.breed}</Text>
              <View style={styles.shelterRow}>
                <Ionicons name="business-outline" size={13} color="#757575" />
                <Text style={styles.shelterName}>{item.shelter}</Text>
                <Text style={styles.shelterDot}>·</Text>
                <Ionicons name="location-outline" size={12} color="#757575" />
                <Text style={styles.locationText}>{item.location}</Text>
              </View>
              <View style={styles.badgesRow}>
                {item.vaccinated && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>✓ Vaccinated</Text>
                  </View>
                )}
                {item.neutered && (
                  <View style={[styles.badge, { backgroundColor: "#E3F2FD" }]}>
                    <Text style={[styles.badgeText, { color: "#1976D2" }]}>✓ Neutered</Text>
                  </View>
                )}
              </View>
              <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
              <View style={styles.petActions}>
                <TouchableOpacity style={styles.adoptBtn}>
                  <Text style={styles.adoptBtnText}>Adopt Me 🐾</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.fosterBtn}>
                  <Text style={styles.fosterBtnText}>Foster</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        style={{ paddingHorizontal: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#E0F2F1", margin: 16, borderRadius: 20, padding: 20 },
  heroEmoji: { fontSize: 52 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#263238" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  statsRow: { flexDirection: "row", paddingHorizontal: 16, marginBottom: 12, gap: 10 },
  statCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, alignItems: "center" },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", textAlign: "center" },
  filterRow: { flexDirection: "row", gap: 8, paddingHorizontal: 16, marginBottom: 10 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  filterChipActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  filterText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  filterTextActive: { color: "#FFFFFF" },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 10 },
  petCard: { backgroundColor: "#FFFFFF", borderRadius: 20, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  petImageArea: { position: "relative", height: 200 },
  petImage: { width: "100%", height: "100%" },
  likeBtn: { position: "absolute", top: 12, right: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" },
  genderBadge: { position: "absolute", bottom: 12, right: 12, width: 28, height: 28, borderRadius: 14, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
  petInfo: { padding: 14, gap: 6 },
  petNameRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  petName: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  petAge: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  petBreed: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  shelterRow: { flexDirection: "row", alignItems: "center", gap: 4, flexWrap: "wrap" },
  shelterName: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  shelterDot: { color: "#BDBDBD" },
  locationText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  badgesRow: { flexDirection: "row", gap: 6 },
  badge: { backgroundColor: "#E8F5E9", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#4CAF50" },
  description: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#263238", lineHeight: 20 },
  petActions: { flexDirection: "row", gap: 10, marginTop: 4 },
  adoptBtn: { flex: 2, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 13, alignItems: "center" },
  adoptBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  fosterBtn: { flex: 1, borderWidth: 1.5, borderColor: "#FF7043", borderRadius: 14, paddingVertical: 13, alignItems: "center" },
  fosterBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
});
