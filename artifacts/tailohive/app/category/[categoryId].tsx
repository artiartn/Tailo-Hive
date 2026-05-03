import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";

const { width } = Dimensions.get("window");
const CARD_W = (width - 40) / 2;

const SORT_OPTIONS = ["Relevance", "Price: Low to High", "Price: High to Low", "Rating", "Newest"];

export default function CategoryScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const insets = useSafeAreaInsets();
  const { addToCart } = useCart();
  const [sortBy, setSortBy] = useState("Relevance");
  const [showSort, setShowSort] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const categoryName = categoryId?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) ?? "Category";
  const products = MOCK_PRODUCTS.slice(0, 12);

  let sorted = [...products];
  if (sortBy === "Price: Low to High") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "Price: High to Low") sorted.sort((a, b) => b.price - a.price);
  if (sortBy === "Rating") sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));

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

      {/* Sort bar */}
      <View style={styles.sortBar}>
        <TouchableOpacity style={styles.sortBtn} onPress={() => setShowSort(!showSort)}>
          <Ionicons name="swap-vertical-outline" size={16} color="#263238" />
          <Text style={styles.sortBtnText}>{sortBy}</Text>
          <Ionicons name={showSort ? "chevron-up" : "chevron-down"} size={14} color="#263238" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="options-outline" size={16} color="#263238" />
          <Text style={styles.sortBtnText}>Filter</Text>
        </TouchableOpacity>
        <Text style={styles.count}>{sorted.length} items</Text>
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
        data={sorted}
        numColumns={2}
        key="cat-grid"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 14, gap: 12, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => router.push(`/product/${item.id}` as any)}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.images[0] }} style={styles.productImg} contentFit="cover" />
            {item.discount_percent > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{item.discount_percent}% OFF</Text>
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
                style={styles.addBtn}
                onPress={() => addToCart({ id: item.id + "-cart", product: item, quantity: 1 })}
                activeOpacity={0.8}
              >
                <Ionicons name="add" size={14} color="#FFFFFF" />
                <Text style={styles.addBtnText}>Add</Text>
              </TouchableOpacity>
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
  sortBar: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EEEEEE", gap: 10 },
  sortBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#F5F5F5", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
  filterBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#F5F5F5", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7 },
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
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
