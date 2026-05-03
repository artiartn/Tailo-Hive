import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";

const { width } = Dimensions.get("window");
const CARD_W = (width - 40) / 2;

const SORT_OPTIONS = ["Relevance", "Price: Low to High", "Price: High to Low", "Rating", "Newest"];
const BRANDS = ["All", "Royal Canin", "Pedigree", "Kong", "Whiskas", "TropiClean", "Zymox"];
const RATINGS = [4.5, 4, 3.5, 3];
const PRICE_RANGES = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 – ₹1000", min: 500, max: 1000 },
  { label: "₹1000 – ₹2000", min: 1000, max: 2000 },
  { label: "Above ₹2000", min: 2000, max: Infinity },
];

export default function CategoryScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const [sortBy, setSortBy] = useState("Relevance");
  const [showSort, setShowSort] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [selectedPrice, setSelectedPrice] = useState<null | typeof PRICE_RANGES[0]>(null);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const categoryName = categoryId?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) ?? "Category";

  let products = [...MOCK_PRODUCTS];
  if (selectedBrand !== "All") products = products.filter((p) => p.brand === selectedBrand);
  if (minRating > 0) products = products.filter((p) => (p.rating ?? 0) >= minRating);
  if (selectedPrice) products = products.filter((p) => p.price >= selectedPrice.min && p.price <= selectedPrice.max);
  if (sortBy === "Price: Low to High") products.sort((a, b) => a.price - b.price);
  if (sortBy === "Price: High to Low") products.sort((a, b) => b.price - a.price);
  if (sortBy === "Rating") products.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const activeFilters = (selectedBrand !== "All" ? 1 : 0) + (minRating > 0 ? 1 : 0) + (selectedPrice ? 1 : 0);

  const handleAddToCart = (item: typeof MOCK_PRODUCTS[0]) => {
    addItem({ product_id: item.id, product_name: item.name, product_image: item.images[0], brand: item.brand, price: item.price, quantity: 1 });
    setAddedIds((prev) => new Set([...prev, item.id]));
    setTimeout(() => setAddedIds((prev) => { const next = new Set(prev); next.delete(item.id); return next; }), 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>{categoryName}</Text>
        <TouchableOpacity onPress={() => router.push("/search" as any)}>
          <Ionicons name="search-outline" size={22} color="#263238" />
        </TouchableOpacity>
      </View>

      {/* Sort + Filter bar */}
      <View style={styles.sortBar}>
        <TouchableOpacity style={styles.sortBtn} onPress={() => setShowSort(!showSort)}>
          <Ionicons name="swap-vertical-outline" size={16} color="#263238" />
          <Text style={styles.sortBtnText}>{sortBy}</Text>
          <Ionicons name={showSort ? "chevron-up" : "chevron-down"} size={14} color="#263238" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.filterBtn, activeFilters > 0 && styles.filterBtnActive]} onPress={() => setShowFilter(true)}>
          <Ionicons name="options-outline" size={16} color={activeFilters > 0 ? "#FF7043" : "#263238"} />
          <Text style={[styles.sortBtnText, activeFilters > 0 && { color: "#FF7043" }]}>Filter{activeFilters > 0 ? ` (${activeFilters})` : ""}</Text>
        </TouchableOpacity>
        <Text style={styles.count}>{products.length} items</Text>
      </View>

      {showSort && (
        <View style={styles.sortDropdown}>
          {SORT_OPTIONS.map((o) => (
            <TouchableOpacity
              key={o}
              style={[styles.sortOption, sortBy === o && styles.sortOptionActive]}
              onPress={() => { setSortBy(o); setShowSort(false); }}
            >
              <Text style={[styles.sortOptionText, sortBy === o && styles.sortOptionTextActive]}>{o}</Text>
              {sortBy === o && <Ionicons name="checkmark" size={16} color="#FF7043" />}
            </TouchableOpacity>
          ))}
        </View>
      )}

      <FlatList
        data={products}
        numColumns={2}
        key="cat-grid"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 14, gap: 12, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingTop: 60, gap: 12 }}>
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" }}>No products match your filters</Text>
            <TouchableOpacity
              style={{ backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 20, paddingVertical: 10 }}
              onPress={() => { setSelectedBrand("All"); setMinRating(0); setSelectedPrice(null); }}
            >
              <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFF" }}>Clear Filters</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => {
          const added = addedIds.has(item.id);
          return (
            <TouchableOpacity
              style={styles.productCard}
              onPress={() => router.push(`/product/${item.id}` as any)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: item.images[0] }} style={styles.productImg} contentFit="cover" />
              {item.discount_pct > 0 && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{item.discount_pct}% OFF</Text>
                </View>
              )}
              {item.is_bestseller && (
                <View style={styles.bestsellerBadge}>
                  <Text style={styles.bestsellerText}>Bestseller</Text>
                </View>
              )}
              <View style={styles.productInfo}>
                <Text style={styles.brandName}>{item.brand}</Text>
                <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
                <View style={styles.ratingRow}>
                  <Text style={styles.ratingStar}>★</Text>
                  <Text style={styles.ratingValue}>{item.rating ?? "4.3"}</Text>
                  <Text style={styles.ratingCount}>({item.review_count ?? 128})</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>₹{item.price}</Text>
                  {item.original_price > item.price && (
                    <Text style={styles.mrp}>₹{item.original_price}</Text>
                  )}
                </View>
                <TouchableOpacity
                  style={[styles.addBtn, added && { backgroundColor: "#4CAF50" }]}
                  onPress={() => handleAddToCart(item)}
                  activeOpacity={0.8}
                >
                  <Ionicons name={added ? "checkmark" : "add"} size={14} color="#FFFFFF" />
                  <Text style={styles.addBtnText}>{added ? "Added!" : "Add to Cart"}</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* Filter Modal */}
      <Modal visible={showFilter} animationType="slide" transparent onRequestClose={() => setShowFilter(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowFilter(false)} />
        <View style={styles.filterSheet}>
          <View style={styles.filterHandle} />
          <View style={styles.filterHeader}>
            <Text style={styles.filterTitle}>Filter Products</Text>
            <TouchableOpacity onPress={() => { setSelectedBrand("All"); setMinRating(0); setSelectedPrice(null); }}>
              <Text style={styles.clearAll}>Clear All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
            {/* Brand */}
            <Text style={styles.filterSection}>Brand</Text>
            <View style={styles.filterChips}>
              {BRANDS.map((b) => (
                <TouchableOpacity
                  key={b}
                  style={[styles.filterChip, selectedBrand === b && styles.filterChipActive]}
                  onPress={() => setSelectedBrand(b)}
                >
                  <Text style={[styles.filterChipText, selectedBrand === b && { color: "#FF7043" }]}>{b}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Rating */}
            <Text style={styles.filterSection}>Minimum Rating</Text>
            <View style={styles.filterChips}>
              {[0, ...RATINGS].map((r) => (
                <TouchableOpacity
                  key={r}
                  style={[styles.filterChip, minRating === r && styles.filterChipActive]}
                  onPress={() => setMinRating(r)}
                >
                  <Text style={[styles.filterChipText, minRating === r && { color: "#FF7043" }]}>
                    {r === 0 ? "Any" : `★ ${r}+`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Price Range */}
            <Text style={styles.filterSection}>Price Range</Text>
            <View style={styles.filterChips}>
              {PRICE_RANGES.map((pr) => (
                <TouchableOpacity
                  key={pr.label}
                  style={[styles.filterChip, selectedPrice?.label === pr.label && styles.filterChipActive]}
                  onPress={() => setSelectedPrice(selectedPrice?.label === pr.label ? null : pr)}
                >
                  <Text style={[styles.filterChipText, selectedPrice?.label === pr.label && { color: "#FF7043" }]}>
                    {pr.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <View style={[styles.filterActions, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 16 }]}>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowFilter(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyBtn} onPress={() => setShowFilter(false)}>
              <Text style={styles.applyText}>Show {products.length} Results</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  sortBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EEEEEE", gap: 10 },
  sortBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#F5F5F5", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  filterBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#F5F5F5", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  filterBtnActive: { backgroundColor: "#FFF3F0" },
  sortBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  count: { flex: 1, textAlign: "right", fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  sortDropdown: { backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EEEEEE", zIndex: 10 },
  sortOption: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingVertical: 13, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  sortOptionActive: { backgroundColor: "#FFF3F0" },
  sortOptionText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  sortOptionTextActive: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  productCard: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 14, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  productImg: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  discountBadge: { position: "absolute", top: 8, left: 8, backgroundColor: "#FF7043", borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3 },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFFFFF" },
  bestsellerBadge: { position: "absolute", top: 8, right: 8, backgroundColor: "#FFC107", borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3 },
  bestsellerText: { fontFamily: "Nunito_700Bold", fontSize: 9, color: "#FFFFFF" },
  productInfo: { padding: 10, gap: 3 },
  brandName: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  productName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 17 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 2 },
  ratingStar: { color: "#FFC107", fontSize: 11 },
  ratingValue: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#1A1A1A" },
  ratingCount: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#757575" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  mrp: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textDecorationLine: "line-through" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 4, backgroundColor: "#FF7043", borderRadius: 8, paddingVertical: 7, marginTop: 4 },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
  modalOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  filterSheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, paddingHorizontal: 16, maxHeight: "80%" },
  filterHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  filterHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  filterTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  clearAll: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  filterSection: { fontFamily: "Nunito_800ExtraBold", fontSize: 14, color: "#1A1A1A", marginBottom: 10, marginTop: 16 },
  filterChips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  filterChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA" },
  filterChipActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  filterChipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  filterActions: { flexDirection: "row", gap: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  cancelText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  applyBtn: { flex: 2, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  applyText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
