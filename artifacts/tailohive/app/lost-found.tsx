import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const LOST_FOUND = [
  { id: "lf1", type: "lost", pet: "Golden Retriever, Female", name: "Bella", description: "Last seen near Bandra Bandstand. Friendly, wearing blue collar. Call immediately if spotted!", area: "Bandra, Mumbai", date: "May 2, 2026", image: "https://picsum.photos/seed/lf1/300/300", contact: "+91 9876543210", reward: "₹5,000" },
  { id: "lf2", type: "found", pet: "Cat, Unknown breed, Black & white", name: "Unknown", description: "Found near Juhu beach. Well-groomed and friendly. Owner please come forward.", area: "Juhu, Mumbai", date: "May 1, 2026", image: "https://picsum.photos/seed/lf2/300/300", contact: "+91 9123456789", reward: null },
  { id: "lf3", type: "lost", pet: "Labrador, Male, Yellow", name: "Max", description: "Missing since morning. Very friendly. Responds to name Max. Last seen in park.", area: "Powai, Mumbai", date: "Apr 30, 2026", image: "https://picsum.photos/seed/lf3/300/300", contact: "+91 9988776655", reward: "₹2,000" },
];

export default function LostFoundScreen() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState("All");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  const filtered = activeFilter === "All" ? LOST_FOUND : LOST_FOUND.filter((p) => p.type === activeFilter.toLowerCase());

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Lost & Found</Text>
        <TouchableOpacity style={styles.reportBtn}>
          <Ionicons name="add" size={18} color="#FFFFFF" />
          <Text style={styles.reportBtnText}>Report</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        ListHeaderComponent={
          <>
            {/* Alert banner */}
            <View style={styles.alertBanner}>
              <Ionicons name="warning-outline" size={22} color="#FF7043" />
              <Text style={styles.alertText}>Help reunite pets with their families. Share posts to spread awareness.</Text>
            </View>

            {/* Filters */}
            <View style={styles.filterRow}>
              {["All", "Lost", "Found"].map((f) => (
                <TouchableOpacity
                  key={f}
                  style={[styles.filterChip, activeFilter === f && styles.filterChipActive]}
                  onPress={() => setActiveFilter(f)}
                >
                  <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>{f}</Text>
                </TouchableOpacity>
              ))}
              <View style={styles.searchBox}>
                <Ionicons name="search-outline" size={15} color="#757575" />
                <TextInput style={styles.searchInput} placeholder="Search area..." placeholderTextColor="#BDBDBD" />
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Image source={{ uri: item.image }} style={styles.petImage} contentFit="cover" />
              <View style={styles.cardInfo}>
                <View style={styles.typeRow}>
                  <View style={[styles.typeBadge, item.type === "lost" ? styles.lostBadge : styles.foundBadge]}>
                    <Text style={[styles.typeText, item.type === "lost" ? { color: "#F44336" } : { color: "#4CAF50" }]}>
                      {item.type === "lost" ? "🔴 LOST" : "🟢 FOUND"}
                    </Text>
                  </View>
                  {item.reward && (
                    <View style={styles.rewardBadge}>
                      <Text style={styles.rewardText}>Reward {item.reward}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.petName}>{item.name !== "Unknown" ? item.name : "Name Unknown"}</Text>
                <Text style={styles.petDesc}>{item.pet}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color="#757575" />
                  <Text style={styles.locationText}>{item.area}</Text>
                </View>
                <Text style={styles.dateText}>{item.date}</Text>
              </View>
            </View>
            <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
            <View style={styles.cardActions}>
              <TouchableOpacity style={styles.contactBtn}>
                <Ionicons name="call-outline" size={16} color="#FFFFFF" />
                <Text style={styles.contactBtnText}>Contact</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.shareBtn}>
                <Ionicons name="share-social-outline" size={16} color="#FF7043" />
                <Text style={styles.shareBtnText}>Share</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mapBtn}>
                <Ionicons name="map-outline" size={16} color="#4DB6AC" />
                <Text style={styles.mapBtnText}>View Map</Text>
              </TouchableOpacity>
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
  reportBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  reportBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  alertBanner: { flexDirection: "row", alignItems: "flex-start", gap: 10, backgroundColor: "#FFF3F0", borderRadius: 14, padding: 12, margin: 16, marginBottom: 0 },
  alertText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238", flex: 1, lineHeight: 20 },
  filterRow: { flexDirection: "row", gap: 8, padding: 12, alignItems: "center" },
  filterChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  filterChipActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  filterText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  filterTextActive: { color: "#FFFFFF" },
  searchBox: { flex: 1, flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: "#FFFFFF", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8 },
  searchInput: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 13, color: "#1A1A1A" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 12, gap: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  cardTop: { flexDirection: "row", gap: 12 },
  petImage: { width: 90, height: 90, borderRadius: 14, backgroundColor: "#F5F5F5" },
  cardInfo: { flex: 1, gap: 3 },
  typeRow: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  typeBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  lostBadge: { backgroundColor: "#FFEBEE" },
  foundBadge: { backgroundColor: "#E8F5E9" },
  typeText: { fontFamily: "Nunito_700Bold", fontSize: 11 },
  rewardBadge: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: "#FF7043" },
  rewardText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FF7043" },
  petName: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  petDesc: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  locationRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  locationText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  dateText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD" },
  description: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#263238", lineHeight: 20 },
  cardActions: { flexDirection: "row", gap: 8 },
  contactBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, backgroundColor: "#FF7043", borderRadius: 10, paddingVertical: 10 },
  contactBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  shareBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, borderWidth: 1.5, borderColor: "#FF7043", borderRadius: 10, paddingVertical: 10 },
  shareBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  mapBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, borderWidth: 1.5, borderColor: "#4DB6AC", borderRadius: 10, paddingVertical: 10 },
  mapBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4DB6AC" },
});
