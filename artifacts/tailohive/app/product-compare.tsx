import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";

const PRODUCT_A = MOCK_PRODUCTS[0];
const PRODUCT_B = MOCK_PRODUCTS[1] ?? MOCK_PRODUCTS[0];

const SPECS = [
  { label: "Brand", keyA: PRODUCT_A.brand, keyB: PRODUCT_B.brand },
  { label: "Price", keyA: `₹${PRODUCT_A.price}`, keyB: `₹${PRODUCT_B.price}`, compare: true },
  { label: "Rating", keyA: `${PRODUCT_A.rating ?? 4.3}★`, keyB: `${PRODUCT_B.rating ?? 4.1}★`, compare: true },
  { label: "Reviews", keyA: `${PRODUCT_A.review_count ?? 342}`, keyB: `${PRODUCT_B.review_count ?? 189}` },
  { label: "Weight", keyA: "3kg", keyB: "1.5kg" },
  { label: "Age Group", keyA: "Adult", keyB: "Puppy/Adult" },
  { label: "In Stock", keyA: (PRODUCT_A.stock ?? 0) > 0 ? "Yes" : "No", keyB: (PRODUCT_B.stock ?? 0) > 0 ? "Yes" : "No" },
  { label: "Free Delivery", keyA: PRODUCT_A.price >= 499 ? "Yes" : "No", keyB: PRODUCT_B.price >= 499 ? "Yes" : "No" },
];

export default function ProductCompareScreen() {
  const insets = useSafeAreaInsets();
  const { addItem: addToCart } = useCart();
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 80;

  const winner = (a: string, b: string, label: string) => {
    if (label === "Price") {
      return parseInt(a.replace("₹", "")) < parseInt(b.replace("₹", "")) ? "A" : "B";
    }
    if (label === "Rating") {
      return parseFloat(a) > parseFloat(b) ? "A" : "B";
    }
    return null;
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Compare Products</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Products side by side */}
        <View style={styles.productsRow}>
          {[PRODUCT_A, PRODUCT_B].map((p, idx) => (
            <TouchableOpacity
              key={p.id}
              style={styles.productCol}
              onPress={() => router.push(`/product/${p.id}` as any)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: p.images[0] }} style={styles.productImg} contentFit="cover" />
              <Text style={styles.productBrand}>{p.brand}</Text>
              <Text style={styles.productName} numberOfLines={2}>{p.name}</Text>
              <Text style={styles.productPrice}>₹{p.price}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={13} color="#FFC107" />
                <Text style={styles.ratingText}>{p.rating ?? 4.3}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* VS divider */}
        <View style={styles.vsDivider}>
          <View style={styles.vsLine} />
          <View style={styles.vsCircle}><Text style={styles.vsText}>VS</Text></View>
          <View style={styles.vsLine} />
        </View>

        {/* Spec comparison */}
        {SPECS.map((spec, i) => {
          const w = spec.compare ? winner(spec.keyA, spec.keyB, spec.label) : null;
          return (
            <View key={spec.label} style={[styles.specRow, i % 2 === 0 && { backgroundColor: "#F9F9F9" }]}>
              <View style={[styles.specCell, w === "A" && styles.specCellWinner]}>
                <Text style={[styles.specValue, w === "A" && styles.specValueWinner]}>{spec.keyA}</Text>
                {w === "A" && <Ionicons name="trophy" size={14} color="#FFC107" />}
              </View>
              <View style={styles.specLabelCell}>
                <Text style={styles.specLabel}>{spec.label}</Text>
              </View>
              <View style={[styles.specCell, w === "B" && styles.specCellWinner]}>
                {w === "B" && <Ionicons name="trophy" size={14} color="#FFC107" />}
                <Text style={[styles.specValue, w === "B" && styles.specValueWinner]}>{spec.keyB}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Add both to cart */}
      <View style={[styles.actionsBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
        <TouchableOpacity
          style={styles.addCartBtn}
          onPress={() => addToCart({ product_id: PRODUCT_A.id, product_name: PRODUCT_A.name, product_image: PRODUCT_A.images[0], brand: PRODUCT_A.brand, price: PRODUCT_A.price, quantity: 1 })}
        >
          <Ionicons name="bag-add-outline" size={16} color="#FFFFFF" />
          <Text style={styles.addCartBtnText}>Add A</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addCartBtnB} onPress={() => router.push("/cart" as any)}>
          <Ionicons name="bag-outline" size={16} color="#FF7043" />
          <Text style={styles.addCartBtnBText}>View Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.addCartBtn}
          onPress={() => addToCart({ product_id: PRODUCT_B.id, product_name: PRODUCT_B.name, product_image: PRODUCT_B.images[0], brand: PRODUCT_B.brand, price: PRODUCT_B.price, quantity: 1 })}
        >
          <Ionicons name="bag-add-outline" size={16} color="#FFFFFF" />
          <Text style={styles.addCartBtnText}>Add B</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  productsRow: { flexDirection: "row", backgroundColor: "#FFFFFF", padding: 12, gap: 12 },
  productCol: { flex: 1, alignItems: "center", gap: 4 },
  productImg: { width: "100%", height: 120, borderRadius: 12, backgroundColor: "#F5F5F5" },
  productBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  productName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", textAlign: "center", lineHeight: 18 },
  productPrice: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  vsDivider: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8 },
  vsLine: { flex: 1, height: 1, backgroundColor: "#EEEEEE" },
  vsCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center", marginHorizontal: 8 },
  vsText: { fontFamily: "Fraunces_700Bold", fontSize: 13, color: "#FFFFFF" },
  specRow: { flexDirection: "row", paddingVertical: 12, paddingHorizontal: 12, alignItems: "center" },
  specCell: { flex: 1, alignItems: "center", flexDirection: "row", gap: 4, justifyContent: "center" },
  specCellWinner: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 6 },
  specValue: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#1A1A1A" },
  specValueWinner: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  specLabelCell: { width: 80, alignItems: "center" },
  specLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  actionsBar: { flexDirection: "row", gap: 10, paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  addCartBtn: { flex: 1, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 13, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 },
  addCartBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  addCartBtnB: { flex: 1.5, borderWidth: 1.5, borderColor: "#FF7043", borderRadius: 14, paddingVertical: 13, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 },
  addCartBtnBText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
});
