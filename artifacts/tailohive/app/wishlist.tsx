import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/contexts/CartContext";
import { MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

export default function WishlistScreen() {
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const [wishlist, setWishlist] = useState(MOCK_PRODUCTS.filter((p) => p.is_wishlisted));
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const remove = (id: string) => setWishlist((w) => w.filter((p) => p.id !== id));

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Wishlist</Text>
        <Text style={styles.count}>{wishlist.length} items</Text>
      </View>

      {wishlist.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 56 }}>💝</Text>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push("/(tabs)/shop" as any)}>
            <Text style={styles.browseBtnText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          numColumns={2}
          key="wishlist-grid"
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={styles.grid}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}` as any)}
              activeOpacity={0.9}
            >
              <TouchableOpacity style={styles.heartBtn} onPress={() => remove(item.id)}>
                <Ionicons name="heart" size={18} color="#F44336" />
              </TouchableOpacity>
              <Image source={{ uri: item.images[0] }} style={styles.cardImg} contentFit="cover" />
              <View style={styles.cardInfo}>
                <Text style={styles.brand}>{item.brand}</Text>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
                <TouchableOpacity style={styles.addBtn} onPress={() => {
                  addItem({ product_id: item.id, product_name: item.name, product_image: item.images[0], brand: item.brand, price: item.price, quantity: 1 });
                  remove(item.id);
                }}>
                  <Text style={styles.addBtnText}>Move to Cart</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const CARD_W = (width - 40) / 2;

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  count: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyTitle: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" },
  browseBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12 },
  browseBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  grid: { padding: 14, gap: 12 },
  card: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  heartBtn: { position: "absolute", top: 8, right: 8, zIndex: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: "#FFF", alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  cardImg: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  cardInfo: { padding: 10 },
  brand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  name: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18, marginTop: 2 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043", marginTop: 4 },
  addBtn: { marginTop: 8, backgroundColor: "#FF7043", borderRadius: 8, paddingVertical: 8, alignItems: "center" },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
