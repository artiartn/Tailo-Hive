import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useCart } from "@/contexts/CartContext";
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

const PET_TYPES = [
  { id: "all", label: "All", emoji: "🐾" },
  { id: "dog", label: "Dogs", emoji: "🐶" },
  { id: "cat", label: "Cats", emoji: "🐱" },
  { id: "bird", label: "Birds", emoji: "🐦" },
  { id: "fish", label: "Fish", emoji: "🐟" },
];

function ProductGridCard({ item }: { item: typeof MOCK_PRODUCTS[0] }) {
  const { addItem } = useCart();
  return (
    <TouchableOpacity
      style={styles.gridCard}
      onPress={() => router.push(`/product/${item.id}` as any)}
      activeOpacity={0.9}
    >
      {item.discount_pct > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount_pct}% OFF</Text>
        </View>
      )}
      <View style={styles.gridImgBox}>
        <Image source={{ uri: item.images[0] }} style={styles.gridImg} contentFit="cover" />
      </View>
      <View style={styles.gridInfo}>
        <Text style={styles.gridBrand}>{item.brand}</Text>
        <Text style={styles.gridName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.star}>★</Text>
          <Text style={styles.rating}>{item.rating}</Text>
          <Text style={styles.reviewCount}>({item.review_count})</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{item.price}</Text>
          <Text style={styles.origPrice}>₹{item.original_price}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.cartBtn}
        onPress={() => addItem({
          product_id: item.id,
          product_name: item.name,
          product_image: item.images[0],
          brand: item.brand,
          price: item.price,
          quantity: 1,
        })}
        activeOpacity={0.8}
      >
        <Text style={styles.cartBtnIcon}>+</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function ShopScreen() {
  const insets = useSafeAreaInsets();
  const [selectedPet, setSelectedPet] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = 64 + (Platform.OS === "web" ? 34 : insets.bottom);

  const filtered = MOCK_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={[styles.screen]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Text style={styles.title}>Shop</Text>
        <TouchableOpacity onPress={() => router.push("/cart" as any)}>
          <Ionicons name="bag-outline" size={24} color="#263238" />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={18} color="#757575" style={{ marginLeft: 12 }} />
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Search products, brands..."
            placeholderTextColor="#BDBDBD"
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={20} color="#263238" />
        </TouchableOpacity>
      </View>

      {/* Pet filter chips */}
      <FlatList
        data={PET_TYPES}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.petChips}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.petChip, selectedPet === item.id && styles.petChipActive]}
            onPress={() => setSelectedPet(item.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.chipEmoji}>{item.emoji}</Text>
            <Text style={[styles.chipLabel, selectedPet === item.id && styles.chipLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Categories row */}
      <FlatList
        data={MOCK_CATEGORIES}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catRow}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.catChip} activeOpacity={0.8}>
            <Text style={styles.catChipText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Products Grid */}
      <FlatList
        data={filtered}
        numColumns={2}
        key="grid"
        contentContainerStyle={[styles.grid, { paddingBottom: bottomPad }]}
        columnWrapperStyle={{ gap: 12 }}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptySubtitle}>Try a different search term</Text>
          </View>
        }
        renderItem={({ item }) => <ProductGridCard item={item} />}
      />
    </View>
  );
}

const CARD_W = (width - 40) / 2;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: "#FFFFFF",
  },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#1A1A1A" },
  searchRow: { flexDirection: "row", gap: 10, paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#FFFFFF" },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingRight: 12,
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: "#1A1A1A",
  },
  filterBtn: {
    width: 42,
    height: 42,
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  petChips: { paddingHorizontal: 16, paddingVertical: 10, gap: 8, backgroundColor: "#FFFFFF" },
  petChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
  },
  petChipActive: { backgroundColor: "#FF7043" },
  chipEmoji: { fontSize: 14 },
  chipLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  chipLabelActive: { color: "#FFFFFF" },
  catRow: { paddingHorizontal: 16, paddingVertical: 10, gap: 8, backgroundColor: "#F5F5F5" },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEEEE",
  },
  catChipText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238" },
  grid: { paddingHorizontal: 14, paddingTop: 10, gap: 12 },
  gridCard: {
    width: CARD_W,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 10,
    backgroundColor: "#FF7043",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFF" },
  gridImgBox: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  gridImg: { width: "100%", height: "100%" },
  gridInfo: { padding: 10, paddingBottom: 34 },
  gridBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", letterSpacing: 0.5, textTransform: "uppercase" },
  gridName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", marginTop: 2, lineHeight: 18 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3, marginTop: 4 },
  star: { color: "#FFC107", fontSize: 12 },
  rating: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  reviewCount: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  origPrice: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", textDecorationLine: "line-through" },
  cartBtn: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#FF7043",
    alignItems: "center",
    justifyContent: "center",
  },
  cartBtnIcon: { color: "#FFFFFF", fontSize: 18, fontFamily: "Nunito_700Bold", lineHeight: 20 },
  empty: { flex: 1, alignItems: "center", paddingTop: 60 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#1A1A1A", marginTop: 12 },
  emptySubtitle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", marginTop: 4 },
});
