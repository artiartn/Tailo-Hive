import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

const TRENDING = ["Royal Canin", "Dog Toys", "Cat Food", "Puppy Food", "Grooming Kit", "Pet Bed"];
const RECENT = ["Kong toy", "Whiskas cat food", "Dog collar"];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const results = query.length >= 2
    ? MOCK_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const hasResults = results.length > 0;
  const showEmpty = query.length >= 2 && !hasResults;

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      {/* Search bar */}
      <View style={[styles.searchHeader, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#757575" />
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search products, brands..."
            placeholderTextColor="#BDBDBD"
            autoFocus
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={18} color="#BDBDBD" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {!query && (
        <FlatList
          data={[]}
          keyExtractor={() => ""}
          ListHeaderComponent={
            <>
              {/* Recent */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Recent Searches</Text>
                {RECENT.map((r) => (
                  <TouchableOpacity key={r} style={styles.recentRow} onPress={() => setQuery(r)}>
                    <Ionicons name="time-outline" size={18} color="#757575" />
                    <Text style={styles.recentText}>{r}</Text>
                    <Ionicons name="arrow-up-outline" size={16} color="#BDBDBD" style={{ transform: [{ rotate: "45deg" }] }} />
                  </TouchableOpacity>
                ))}
              </View>

              {/* Trending */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Trending</Text>
                <View style={styles.trendingWrap}>
                  {TRENDING.map((t) => (
                    <TouchableOpacity key={t} style={styles.trendingChip} onPress={() => setQuery(t)}>
                      <Ionicons name="trending-up-outline" size={14} color="#FF7043" />
                      <Text style={styles.trendingText}>{t}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </>
          }
          renderItem={() => null}
          contentContainerStyle={{ paddingBottom: bottomPad }}
        />
      )}

      {hasResults && (
        <FlatList
          data={results}
          numColumns={2}
          key="search-results"
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={styles.resultsGrid}
          keyExtractor={(i) => i.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultCard}
              onPress={() => router.push(`/product/${item.id}` as any)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: item.images[0] }} style={styles.resultImg} contentFit="cover" />
              <View style={styles.resultInfo}>
                <Text style={styles.resultBrand}>{item.brand}</Text>
                <Text style={styles.resultName} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.resultPrice}>₹{item.price}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {showEmpty && (
        <View style={styles.noResults}>
          <Text style={{ fontSize: 48 }}>🔍</Text>
          <Text style={styles.noResultsTitle}>No results for "{query}"</Text>
          <Text style={styles.noResultsSubtitle}>Try different keywords or browse categories</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push("/(tabs)/shop" as any)}>
            <Text style={styles.browseBtnText}>Browse Shop</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const CARD_W = (width - 40) / 2;

const styles = StyleSheet.create({
  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
    backgroundColor: "#FFFFFF",
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "#1A1A1A",
  },
  section: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  sectionTitle: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", marginBottom: 10 },
  recentRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10 },
  recentText: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A" },
  trendingWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  trendingChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFF3F0",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  trendingText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  resultsGrid: { padding: 14, gap: 12 },
  resultCard: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 14, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  resultImg: { width: "100%", height: 120, backgroundColor: "#F5F5F5" },
  resultInfo: { padding: 10 },
  resultBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  resultName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18, marginTop: 2 },
  resultPrice: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043", marginTop: 4 },
  noResults: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 8 },
  noResultsTitle: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#1A1A1A", textAlign: "center" },
  noResultsSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center" },
  browseBtn: { marginTop: 12, backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12 },
  browseBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
