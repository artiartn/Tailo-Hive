import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useCart } from "@/contexts/CartContext";
import { MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const product = MOCK_PRODUCTS.find((p) => p.id === productId) ?? MOCK_PRODUCTS[0];

  const [selectedVariant, setSelectedVariant] = useState<string>(product.variants[0]?.id ?? "");
  const [wishlisted, setWishlisted] = useState(product.is_wishlisted);
  const [currentImg, setCurrentImg] = useState(0);
  const [descOpen, setDescOpen] = useState(false);
  const [ingrOpen, setIngrOpen] = useState(false);

  const variant = product.variants.find((v) => v.id === selectedVariant);
  const price = product.price + (variant?.price_modifier ?? 0);

  const handleAddToCart = () => {
    addItem({
      product_id: product.id,
      product_name: product.name,
      product_image: product.images[0],
      brand: product.brand,
      price,
      quantity: 1,
      variant: variant?.variant_value,
    });
    router.push("/cart" as any);
  };

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image carousel */}
        <View style={styles.imageArea}>
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) =>
              setCurrentImg(Math.round(e.nativeEvent.contentOffset.x / width))
            }
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item }) => (
              <View style={[styles.imgBox, { width }]}>
                <Image source={{ uri: item }} style={styles.img} contentFit="contain" />
              </View>
            )}
          />
          {/* Dots */}
          <View style={styles.dots}>
            {product.images.map((_, i) => (
              <View key={i} style={[styles.dot, i === currentImg && styles.dotActive]} />
            ))}
          </View>
          {/* Back */}
          <TouchableOpacity
            style={[styles.backBtn, { top: topPad + 12 }]}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={20} color="#263238" />
          </TouchableOpacity>
          {/* Actions top right */}
          <View style={[styles.topActions, { top: topPad + 12 }]}>
            <TouchableOpacity style={styles.topActionBtn} onPress={() => router.push("/cart" as any)}>
              <Ionicons name="bag-outline" size={20} color="#263238" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.topActionBtn}>
              <Ionicons name="share-outline" size={20} color="#263238" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.brand}>{product.brand.toUpperCase()}</Text>
          <Text style={styles.name}>{product.name}</Text>

          <View style={styles.ratingRow}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.reviewCount}>({product.review_count} reviews)</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{price.toLocaleString()}</Text>
            <Text style={styles.originalPrice}>₹{product.original_price.toLocaleString()}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discount_pct}% OFF</Text>
            </View>
          </View>

          {/* Variants */}
          {product.variants.length > 0 && (
            <View style={styles.variants}>
              <Text style={styles.variantLabel}>{product.variants[0].variant_type}</Text>
              <View style={styles.variantRow}>
                {product.variants.map((v) => (
                  <TouchableOpacity
                    key={v.id}
                    style={[styles.variantPill, selectedVariant === v.id && styles.variantPillActive]}
                    onPress={() => setSelectedVariant(v.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.variantText, selectedVariant === v.id && styles.variantTextActive]}>
                      {v.variant_value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Wishlist */}
          <TouchableOpacity
            style={styles.wishlistRow}
            onPress={() => setWishlisted((w) => !w)}
            activeOpacity={0.8}
          >
            <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? "#F44336" : "#757575"} />
            <Text style={styles.wishlistText}>
              {wishlisted ? "Wishlisted" : "Add to Wishlist"}
            </Text>
          </TouchableOpacity>

          {/* Delivery */}
          <View style={styles.deliveryCard}>
            <Ionicons name="car-outline" size={20} color="#4DB6AC" />
            <View style={{ flex: 1 }}>
              <Text style={styles.deliveryTitle}>Free Delivery</Text>
              <Text style={styles.deliverySubtitle}>Estimated by Tomorrow</Text>
            </View>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
          </View>

          {/* Description accordion */}
          <TouchableOpacity
            style={styles.accordion}
            onPress={() => setDescOpen((o) => !o)}
            activeOpacity={0.8}
          >
            <Text style={styles.accordionTitle}>Description</Text>
            <Ionicons name={descOpen ? "chevron-up" : "chevron-down"} size={18} color="#757575" />
          </TouchableOpacity>
          {descOpen && <Text style={styles.accordionBody}>{product.description}</Text>}

          <TouchableOpacity
            style={styles.accordion}
            onPress={() => setIngrOpen((o) => !o)}
            activeOpacity={0.8}
          >
            <Text style={styles.accordionTitle}>Ingredients</Text>
            <Ionicons name={ingrOpen ? "chevron-up" : "chevron-down"} size={18} color="#757575" />
          </TouchableOpacity>
          {ingrOpen && <Text style={styles.accordionBody}>{product.ingredients}</Text>}

          {/* Reviews preview */}
          {product.reviews.length > 0 && (
            <View style={styles.reviewsPreview}>
              <Text style={styles.reviewsTitle}>Customer Reviews</Text>
              {product.reviews.slice(0, 2).map((r) => (
                <View key={r.id} style={styles.reviewCard}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.reviewUser}>
                      <View style={styles.reviewAvatar}>
                        <Text style={{ color: "#FFF", fontFamily: "Nunito_700Bold" }}>
                          {r.user_name[0]}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.reviewName}>{r.user_name}</Text>
                        {r.is_verified_buyer && (
                          <View style={styles.verifiedBadge}>
                            <Text style={styles.verifiedText}>Verified Buyer</Text>
                          </View>
                        )}
                      </View>
                    </View>
                    <View style={styles.reviewRating}>
                      <Text style={styles.star}>★</Text>
                      <Text style={styles.reviewRatingNum}>{r.rating}</Text>
                    </View>
                  </View>
                  <Text style={styles.reviewBody}>{r.body}</Text>
                  <Text style={styles.reviewDate}>{r.created_at}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Also bought */}
          <View style={styles.alsoBought}>
            <Text style={styles.alsoBoughtTitle}>Customers Also Bought</Text>
            <FlatList
              data={MOCK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(i) => i.id}
              contentContainerStyle={{ gap: 10 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.alsoCard}
                  onPress={() => router.replace(`/product/${item.id}` as any)}
                  activeOpacity={0.85}
                >
                  <Image source={{ uri: item.images[0] }} style={styles.alsoImg} contentFit="cover" />
                  <Text style={styles.alsoName} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.alsoPrice}>₹{item.price}</Text>
                </TouchableOpacity>
              )}
            />
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 0) }]}>
        <TouchableOpacity
          style={styles.wishlistBtn}
          onPress={() => setWishlisted((w) => !w)}
          activeOpacity={0.85}
        >
          <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? "#F44336" : "#263238"} />
          <Text style={styles.wishlistBtnText}>Wishlist</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart} activeOpacity={0.85}>
          <Text style={styles.cartBtnText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageArea: { position: "relative", backgroundColor: "#FFF3F0" },
  imgBox: { height: 280, alignItems: "center", justifyContent: "center", padding: 20 },
  img: { width: "100%", height: "100%" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, paddingBottom: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#BDBDBD" },
  dotActive: { width: 18, backgroundColor: "#FF7043" },
  backBtn: {
    position: "absolute",
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  topActions: { position: "absolute", right: 16, flexDirection: "row", gap: 8 },
  topActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: { padding: 16 },
  brand: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", letterSpacing: 1 },
  name: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", marginTop: 4, lineHeight: 26 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 },
  star: { color: "#FFC107", fontSize: 14 },
  rating: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  reviewCount: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10 },
  price: { fontFamily: "Nunito_800ExtraBold", fontSize: 22, color: "#FF7043" },
  originalPrice: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#BDBDBD", textDecorationLine: "line-through" },
  discountBadge: { backgroundColor: "#E8F5E9", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#4CAF50" },
  variants: { marginTop: 14 },
  variantLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", marginBottom: 8 },
  variantRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  variantPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
  },
  variantPillActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  variantText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  variantTextActive: { color: "#FF7043" },
  wishlistRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 14 },
  wishlistText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#757575" },
  deliveryCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#E0F2F1",
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
  },
  deliveryTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  deliverySubtitle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  accordion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    marginTop: 8,
  },
  accordionTitle: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  accordionBody: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: "#757575",
    lineHeight: 22,
    paddingBottom: 12,
  },
  reviewsPreview: { marginTop: 12 },
  reviewsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 10 },
  reviewCard: {
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  reviewUser: { flexDirection: "row", alignItems: "center", gap: 8 },
  reviewAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#FF7043",
    alignItems: "center",
    justifyContent: "center",
  },
  reviewName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  verifiedBadge: { backgroundColor: "#E0F2F1", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginTop: 2 },
  verifiedText: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#4DB6AC" },
  reviewRating: { flexDirection: "row", alignItems: "center", gap: 2 },
  reviewRatingNum: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  reviewBody: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#1A1A1A", lineHeight: 20 },
  reviewDate: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", marginTop: 6 },
  alsoBought: { marginTop: 16 },
  alsoBoughtTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 10 },
  alsoCard: { width: 130, borderRadius: 12, overflow: "hidden", backgroundColor: "#F5F5F5" },
  alsoImg: { width: "100%", height: 100 },
  alsoName: { padding: 8, fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A", lineHeight: 16 },
  alsoPrice: { paddingHorizontal: 8, paddingBottom: 8, fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  bottomBar: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  wishlistBtn: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
    borderRadius: 14,
    paddingVertical: 14,
  },
  wishlistBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  cartBtn: {
    flex: 3,
    backgroundColor: "#FF7043",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  cartBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
