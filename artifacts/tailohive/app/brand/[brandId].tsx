import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");
const CARD_W = (width - 40) / 2;

const BRANDS: Record<string, { name: string; logo: string; description: string; founded: string; country: string; banner: string }> = {
  "royal-canin": { name: "Royal Canin", logo: "https://picsum.photos/seed/royalcanin/80/80", description: "Science-backed nutrition tailored to your pet's specific needs.", founded: "1968", country: "France", banner: "https://picsum.photos/seed/rcbanner/800/300" },
  "pedigree": { name: "Pedigree", logo: "https://picsum.photos/seed/pedigree/80/80", description: "Complete & balanced nutrition for happy, healthy dogs.", founded: "1957", country: "USA", banner: "https://picsum.photos/seed/pedbanner/800/300" },
};

export default function BrandScreen() {
  const { brandId } = useLocalSearchParams<{ brandId: string }>();
  const insets = useSafeAreaInsets();
  const [following, setFollowing] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const brand = BRANDS[brandId ?? "royal-canin"] ?? BRANDS["royal-canin"];
  const products = MOCK_PRODUCTS.filter((p) => p.brand.toLowerCase().replace(/\s+/g, "-") === brandId).slice(0, 6);
  const displayProducts = products.length > 0 ? products : MOCK_PRODUCTS.slice(0, 6);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <FlatList
        data={displayProducts}
        numColumns={2}
        key="brand-grid"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24, gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Banner */}
            <View style={[styles.bannerArea, { marginTop: -(Platform.OS === "web" ? 0 : 0) }]}>
              <TouchableOpacity style={[styles.backBtn, { top: topPad + 12 }]} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <Image source={{ uri: brand.banner }} style={styles.bannerImg} contentFit="cover" />
              <View style={styles.bannerOverlay} />
            </View>

            {/* Brand info */}
            <View style={styles.brandCard}>
              <View style={styles.brandHeader}>
                <Image source={{ uri: brand.logo }} style={styles.brandLogo} contentFit="cover" />
                <View style={{ flex: 1 }}>
                  <Text style={styles.brandName}>{brand.name}</Text>
                  <View style={styles.brandMeta}>
                    <Text style={styles.brandMetaText}>Est. {brand.founded}</Text>
                    <Text style={styles.brandMetaDot}>·</Text>
                    <Text style={styles.brandMetaText}>{brand.country}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.followBtn, following && styles.followBtnActive]}
                  onPress={() => setFollowing(!following)}
                >
                  <Text style={[styles.followText, following && styles.followTextActive]}>
                    {following ? "Following" : "Follow"}
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.brandDesc}>{brand.description}</Text>
              <View style={styles.brandStats}>
                <View style={styles.brandStat}>
                  <Text style={styles.brandStatValue}>{displayProducts.length}+</Text>
                  <Text style={styles.brandStatLabel}>Products</Text>
                </View>
                <View style={styles.brandStatDivider} />
                <View style={styles.brandStat}>
                  <Text style={styles.brandStatValue}>4.8★</Text>
                  <Text style={styles.brandStatLabel}>Avg Rating</Text>
                </View>
                <View style={styles.brandStatDivider} />
                <View style={styles.brandStat}>
                  <Text style={styles.brandStatValue}>50K+</Text>
                  <Text style={styles.brandStatLabel}>Followers</Text>
                </View>
              </View>
            </View>

            <Text style={styles.productsTitle}>All Products</Text>
          </>
        }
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
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>₹{item.price}</Text>
                {item.original_price > item.price && (
                  <Text style={styles.mrp}>₹{item.original_price}</Text>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bannerArea: { height: 200, position: "relative", overflow: "hidden", marginHorizontal: -14, marginTop: -0 },
  bannerImg: { position: "absolute", width: "100%", height: "100%" },
  bannerOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, height: 80, backgroundColor: "rgba(0,0,0,0.3)" },
  backBtn: { position: "absolute", left: 16, zIndex: 10, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" },
  brandCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 14, gap: 10, marginBottom: 16 },
  brandHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  brandLogo: { width: 56, height: 56, borderRadius: 14, backgroundColor: "#F5F5F5" },
  brandName: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  brandMeta: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 2 },
  brandMetaText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  brandMetaDot: { color: "#BDBDBD" },
  followBtn: { borderWidth: 1.5, borderColor: "#FF7043", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 7 },
  followBtnActive: { backgroundColor: "#FF7043" },
  followText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  followTextActive: { color: "#FFFFFF" },
  brandDesc: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  brandStats: { flexDirection: "row", paddingTop: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  brandStat: { flex: 1, alignItems: "center" },
  brandStatValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  brandStatLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", marginTop: 2 },
  brandStatDivider: { width: 1, backgroundColor: "#EEEEEE" },
  productsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 4 },
  productCard: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 14, overflow: "hidden" },
  productImg: { width: "100%", height: 120, backgroundColor: "#F5F5F5" },
  discountBadge: { position: "absolute", top: 8, left: 8, backgroundColor: "#FF7043", borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFFFFF" },
  productInfo: { padding: 10 },
  productName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 4 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  mrp: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textDecorationLine: "line-through" },
});
