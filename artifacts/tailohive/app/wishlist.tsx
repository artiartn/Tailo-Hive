import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";

const { width } = Dimensions.get("window");

export default function WishlistScreen() {
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const { items, remove } = useWishlist();
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Wishlist</Text>
        <Text style={styles.count}>{items.length} items</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 72 }}>💝</Text>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySub}>Save items you love to find them here</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push("/(tabs)/shop" as any)}>
            <Text style={styles.browseBtnText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={items}
          numColumns={2}
          key="wishlist-grid"
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={styles.grid}
          keyExtractor={(i) => i.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => router.push(`/product/${item.id}` as any)}
              activeOpacity={0.9}
            >
              <TouchableOpacity style={styles.heartBtn} onPress={() => remove(item.id)}>
                <Ionicons name="heart" size={18} color="#F44336" />
              </TouchableOpacity>
              <Image source={{ uri: item.image }} style={styles.cardImg} contentFit="cover" />
              <View style={styles.cardInfo}>
                <Text style={styles.brand}>{item.brand}</Text>
                <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>₹{item.price}</Text>
                  <Text style={styles.origPrice}>₹{item.original_price}</Text>
                </View>
                <TouchableOpacity style={styles.addBtn} onPress={() => {
                  addItem({ product_id: item.id, product_name: item.name, product_image: item.image, brand: item.brand, price: item.price, quantity: 1 });
                  remove(item.id);
                }}>
                  <Ionicons name="bag-add-outline" size={14} color="#FFFFFF" />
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
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10, padding: 32 },
  emptyTitle: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#1A1A1A" },
  emptySub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center" },
  browseBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 28, paddingVertical: 14, marginTop: 8 },
  browseBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  grid: { padding: 14, gap: 12, paddingBottom: 40 },
  card: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  heartBtn: { position: "absolute", top: 8, right: 8, zIndex: 10, width: 32, height: 32, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.9)", alignItems: "center", justifyContent: "center" },
  cardImg: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  cardInfo: { padding: 10 },
  brand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase", letterSpacing: 0.5 },
  name: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", marginTop: 2, lineHeight: 18 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  origPrice: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", textDecorationLine: "line-through" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, backgroundColor: "#FF7043", borderRadius: 10, paddingVertical: 8, marginTop: 8 },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
