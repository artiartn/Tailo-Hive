import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
import { useWishlist } from "@/contexts/WishlistContext";
import { useTheme } from "@/contexts/ThemeContext";
import { MOCK_PRODUCTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const insets = useSafeAreaInsets();
  const { addItem, updateQuantity, items } = useCart();
  const { isWishlisted, toggle } = useWishlist();
  const { colors } = useTheme();

  const product = MOCK_PRODUCTS.find((p) => p.id === productId) ?? MOCK_PRODUCTS[0];

  const [selectedVariant, setSelectedVariant] = useState<string>(product.variants[0]?.id ?? "");
  const [currentImg, setCurrentImg] = useState(0);
  const [descOpen, setDescOpen] = useState(false);
  const [ingrOpen, setIngrOpen] = useState(false);
  const [notifyRequested, setNotifyRequested] = useState(false);

  const variant = product.variants.find((v) => v.id === selectedVariant);
  const price = product.price + (variant?.price_modifier ?? 0);
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;

  const cartItem = items.find((i) => i.product_id === product.id && i.variant === variant?.variant_value);
  const cartQty = cartItem?.quantity ?? 0;

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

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
  };

  const handleWishlistToggle = () => {
    toggle({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      original_price: product.original_price,
      image: product.images[0],
      rating: product.rating,
      review_count: product.review_count,
      discount_pct: product.discount_pct,
    });
  };

  const handleNotify = () => {
    setNotifyRequested(true);
    Alert.alert(
      "🔔 Notify Me",
      `We'll alert you when "${product.name}" is back in stock!`,
      [{ text: "Got it!", style: "default" }]
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image carousel */}
        <View style={[styles.imageArea, { backgroundColor: colors.cardAlt }]}>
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
          <View style={styles.dots}>
            {product.images.map((_, i) => (
              <View key={i} style={[styles.dot, i === currentImg && styles.dotActive]} />
            ))}
          </View>
          <TouchableOpacity style={[styles.backBtn, { top: topPad + 12 }]} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color="#263238" />
          </TouchableOpacity>
          <View style={[styles.topActions, { top: topPad + 12 }]}>
            <TouchableOpacity style={styles.topActionBtn} onPress={() => router.push("/cart" as any)}>
              <Ionicons name="bag-outline" size={20} color="#263238" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.topActionBtn} onPress={handleWishlistToggle}>
              <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? "#F44336" : "#263238"} />
            </TouchableOpacity>
          </View>

          {outOfStock && (
            <View style={styles.oosBanner}>
              <Text style={styles.oosBannerText}>Out of Stock</Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={[styles.content, { backgroundColor: colors.card }]}>
          {product.is_bestseller && (
            <View style={styles.bestsellerBadge}>
              <Text style={styles.bestsellerText}>⭐ BESTSELLER</Text>
            </View>
          )}
          <Text style={[styles.brand, { color: colors.subtext }]}>{product.brand.toUpperCase()}</Text>
          <Text style={[styles.name, { color: colors.text }]}>{product.name}</Text>

          <View style={styles.ratingRow}>
            <Text style={styles.star}>★</Text>
            <Text style={[styles.rating, { color: colors.text }]}>{product.rating}</Text>
            <Text style={[styles.reviewCount, { color: colors.subtext }]}>({product.review_count} reviews)</Text>
            {product.is_flash_sale && (
              <View style={styles.saleBadge}>
                <Ionicons name="flash" size={11} color="#FFD600" />
                <Text style={styles.saleText}>FLASH SALE</Text>
              </View>
            )}
          </View>

          <View style={styles.priceRow}>
            <Text style={[styles.price, outOfStock && { color: colors.subtext }]}>₹{price.toLocaleString()}</Text>
            <Text style={styles.originalPrice}>₹{product.original_price.toLocaleString()}</Text>
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>{product.discount_pct}% OFF</Text>
            </View>
          </View>

          {outOfStock && (
            <View style={styles.stockWarn}>
              <Ionicons name="alert-circle-outline" size={16} color="#F44336" />
              <Text style={styles.stockWarnText}>Currently unavailable — We'll notify you when it's back!</Text>
            </View>
          )}

          {/* Variants */}
          {product.variants.length > 0 && (
            <View style={styles.variants}>
              <Text style={[styles.variantLabel, { color: colors.text }]}>{product.variants[0].variant_type}</Text>
              <View style={styles.variantRow}>
                {product.variants.map((v) => (
                  <TouchableOpacity
                    key={v.id}
                    style={[styles.variantPill, { borderColor: colors.border }, selectedVariant === v.id && styles.variantPillActive]}
                    onPress={() => setSelectedVariant(v.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.variantText, { color: colors.subtext }, selectedVariant === v.id && styles.variantTextActive]}>
                      {v.variant_value}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Wishlist row */}
          <TouchableOpacity style={styles.wishlistRow} onPress={handleWishlistToggle} activeOpacity={0.8}>
            <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? "#F44336" : colors.subtext} />
            <Text style={[styles.wishlistText, wishlisted && { color: "#F44336" }]}>
              {wishlisted ? "Wishlisted ❤️" : "Add to Wishlist"}
            </Text>
          </TouchableOpacity>

          {/* Delivery */}
          <View style={styles.deliveryCard}>
            <Ionicons name="car-outline" size={20} color="#4DB6AC" />
            <View style={{ flex: 1 }}>
              <Text style={styles.deliveryTitle}>{product.price > 499 ? "Free Delivery" : "Delivery ₹49"}</Text>
              <Text style={styles.deliverySubtitle}>Estimated by Tomorrow · Easy returns</Text>
            </View>
            <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
          </View>

          {/* Description accordion */}
          <TouchableOpacity style={[styles.accordion, { borderTopColor: colors.border }]} onPress={() => setDescOpen((o) => !o)} activeOpacity={0.8}>
            <Text style={[styles.accordionTitle, { color: colors.text }]}>Description</Text>
            <Ionicons name={descOpen ? "chevron-up" : "chevron-down"} size={18} color={colors.subtext} />
          </TouchableOpacity>
          {descOpen && <Text style={[styles.accordionBody, { color: colors.subtext }]}>{product.description}</Text>}

          <TouchableOpacity style={[styles.accordion, { borderTopColor: colors.border }]} onPress={() => setIngrOpen((o) => !o)} activeOpacity={0.8}>
            <Text style={[styles.accordionTitle, { color: colors.text }]}>Ingredients</Text>
            <Ionicons name={ingrOpen ? "chevron-up" : "chevron-down"} size={18} color={colors.subtext} />
          </TouchableOpacity>
          {ingrOpen && <Text style={[styles.accordionBody, { color: colors.subtext }]}>{product.ingredients}</Text>}

          {/* Reviews */}
          {product.reviews.length > 0 && (
            <View style={styles.reviewsPreview}>
              <Text style={[styles.reviewsTitle, { color: colors.text }]}>Customer Reviews</Text>
              {product.reviews.slice(0, 2).map((r) => (
                <View key={r.id} style={[styles.reviewCard, { backgroundColor: colors.cardAlt }]}>
                  <View style={styles.reviewHeader}>
                    <View style={styles.reviewUser}>
                      <View style={styles.reviewAvatar}>
                        <Text style={{ color: "#FFF", fontFamily: "Nunito_700Bold" }}>{r.user_name[0]}</Text>
                      </View>
                      <View>
                        <Text style={[styles.reviewName, { color: colors.text }]}>{r.user_name}</Text>
                        {r.is_verified_buyer && (
                          <View style={styles.verifiedBadge}>
                            <Text style={styles.verifiedText}>Verified Buyer</Text>
                          </View>
                        )}
                      </View>
                    </View>
                    <View style={styles.reviewRating}>
                      <Text style={styles.star}>★</Text>
                      <Text style={[styles.reviewRatingNum, { color: colors.text }]}>{r.rating}</Text>
                    </View>
                  </View>
                  <Text style={[styles.reviewBody, { color: colors.text }]}>{r.body}</Text>
                  <Text style={[styles.reviewDate, { color: colors.subtext }]}>{r.created_at}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Also bought */}
          <View style={styles.alsoBought}>
            <Text style={[styles.alsoBoughtTitle, { color: colors.text }]}>Customers Also Bought</Text>
            <FlatList
              data={MOCK_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(i) => i.id}
              contentContainerStyle={{ gap: 10 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.alsoCard, { backgroundColor: colors.cardAlt }]}
                  onPress={() => router.replace(`/product/${item.id}` as any)}
                  activeOpacity={0.85}
                >
                  <Image source={{ uri: item.images[0] }} style={styles.alsoImg} contentFit="cover" />
                  <Text style={[styles.alsoName, { color: colors.text }]} numberOfLines={2}>{item.name}</Text>
                  <Text style={styles.alsoPrice}>₹{item.price}</Text>
                </TouchableOpacity>
              )}
            />
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 20 : 0), backgroundColor: colors.card }]}>
        <TouchableOpacity style={styles.wishlistBtn} onPress={handleWishlistToggle} activeOpacity={0.85}>
          <Ionicons name={wishlisted ? "heart" : "heart-outline"} size={20} color={wishlisted ? "#F44336" : colors.text} />
          <Text style={[styles.wishlistBtnText, { color: colors.text }]}>{wishlisted ? "Wishlisted" : "Wishlist"}</Text>
        </TouchableOpacity>

        {outOfStock ? (
          <TouchableOpacity
            style={[styles.cartAddBtn, notifyRequested ? styles.notifiedBtn : styles.notifyBtn]}
            onPress={handleNotify}
            disabled={notifyRequested}
            activeOpacity={0.85}
          >
            <Ionicons name={notifyRequested ? "checkmark-circle-outline" : "notifications-outline"} size={18} color="#FFFFFF" />
            <Text style={styles.cartBtnText}>
              {notifyRequested ? "You'll be Notified" : "Notify Me"}
            </Text>
          </TouchableOpacity>
        ) : cartQty === 0 ? (
          <TouchableOpacity style={styles.cartAddBtn} onPress={handleAddToCart} activeOpacity={0.85}>
            <Ionicons name="bag-add-outline" size={18} color="#FFFFFF" />
            <Text style={styles.cartBtnText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.cartStepperBar}>
            <TouchableOpacity style={styles.stepBtn} onPress={() => updateQuantity(cartItem!.id, cartQty - 1)}>
              <Text style={styles.stepBtnText}>−</Text>
            </TouchableOpacity>
            <View style={{ flex: 1, alignItems: "center" }}>
              <Text style={styles.stepQty}>{cartQty} in cart</Text>
            </View>
            <TouchableOpacity style={styles.stepBtn} onPress={() => updateQuantity(cartItem!.id, cartQty + 1)}>
              <Text style={styles.stepBtnText}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.goCartBtn} onPress={() => router.push("/cart" as any)}>
              <Text style={styles.goCartText}>Cart →</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageArea: { position: "relative" },
  imgBox: { height: 280, alignItems: "center", justifyContent: "center", padding: 20 },
  img: { width: "100%", height: "100%" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, paddingBottom: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#BDBDBD" },
  dotActive: { width: 18, backgroundColor: "#FF7043" },
  backBtn: { position: "absolute", left: 16, width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  topActions: { position: "absolute", right: 16, flexDirection: "row", gap: 8 },
  topActionBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  oosBanner: { position: "absolute", bottom: 20, left: 20, backgroundColor: "#F44336", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  oosBannerText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
  content: { padding: 16 },
  bestsellerBadge: { backgroundColor: "#FFF8E1", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-start", marginBottom: 6 },
  bestsellerText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#F57F17", letterSpacing: 0.5 },
  brand: { fontFamily: "Nunito_600SemiBold", fontSize: 11, letterSpacing: 1 },
  name: { fontFamily: "Fraunces_700Bold", fontSize: 20, marginTop: 4, lineHeight: 26 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 6 },
  star: { color: "#FFC107", fontSize: 14 },
  rating: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  reviewCount: { fontFamily: "Nunito_400Regular", fontSize: 13, flex: 1 },
  saleBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "#263238", borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  saleText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFD600" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10 },
  price: { fontFamily: "Nunito_800ExtraBold", fontSize: 22, color: "#FF7043" },
  originalPrice: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#BDBDBD", textDecorationLine: "line-through" },
  discountBadge: { backgroundColor: "#E8F5E9", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#4CAF50" },
  stockWarn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#FFF5F5", borderRadius: 10, padding: 10, marginTop: 10 },
  stockWarnText: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#F44336", flex: 1, lineHeight: 17 },
  variants: { marginTop: 14 },
  variantLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, marginBottom: 8 },
  variantRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  variantPill: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  variantPillActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  variantText: { fontFamily: "Nunito_700Bold", fontSize: 13 },
  variantTextActive: { color: "#FF7043" },
  wishlistRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 14, paddingVertical: 6 },
  wishlistText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#757575" },
  deliveryCard: { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: "#E0F2F1", borderRadius: 12, padding: 12, marginTop: 14 },
  deliveryTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  deliverySubtitle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  accordion: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 14, borderTopWidth: 1, marginTop: 8 },
  accordionTitle: { fontFamily: "Nunito_700Bold", fontSize: 15 },
  accordionBody: { fontFamily: "Nunito_400Regular", fontSize: 14, lineHeight: 22, paddingBottom: 12 },
  reviewsPreview: { marginTop: 12 },
  reviewsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, marginBottom: 10 },
  reviewCard: { borderRadius: 12, padding: 12, marginBottom: 8 },
  reviewHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
  reviewUser: { flexDirection: "row", alignItems: "center", gap: 8 },
  reviewAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
  reviewName: { fontFamily: "Nunito_700Bold", fontSize: 13 },
  verifiedBadge: { backgroundColor: "#E0F2F1", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, marginTop: 2 },
  verifiedText: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#4DB6AC" },
  reviewRating: { flexDirection: "row", alignItems: "center", gap: 2 },
  reviewRatingNum: { fontFamily: "Nunito_700Bold", fontSize: 13 },
  reviewBody: { fontFamily: "Nunito_400Regular", fontSize: 13, lineHeight: 20 },
  reviewDate: { fontFamily: "Nunito_400Regular", fontSize: 11, marginTop: 6 },
  alsoBought: { marginTop: 16 },
  alsoBoughtTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, marginBottom: 10 },
  alsoCard: { width: 130, borderRadius: 12, overflow: "hidden" },
  alsoImg: { width: "100%", height: 100 },
  alsoName: { padding: 8, fontFamily: "Nunito_700Bold", fontSize: 12, lineHeight: 16 },
  alsoPrice: { paddingHorizontal: 8, paddingBottom: 8, fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  bottomBar: { flexDirection: "row", gap: 10, paddingHorizontal: 16, paddingTop: 12, shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  wishlistBtn: { flex: 2, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14 },
  wishlistBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  cartAddBtn: { flex: 3, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center", flexDirection: "row", justifyContent: "center", gap: 6 },
  notifyBtn: { backgroundColor: "#5C6BC0" },
  notifiedBtn: { backgroundColor: "#4CAF50" },
  cartBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  cartStepperBar: { flex: 3, flexDirection: "row", alignItems: "center", backgroundColor: "#FF7043", borderRadius: 14, overflow: "hidden" },
  stepBtn: { width: 44, height: 50, alignItems: "center", justifyContent: "center" },
  stepBtnText: { fontFamily: "Nunito_700Bold", fontSize: 22, color: "#FFFFFF", lineHeight: 26 },
  stepQty: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  goCartBtn: { backgroundColor: "rgba(255,255,255,0.2)", paddingHorizontal: 12, paddingVertical: 6, margin: 6, borderRadius: 8 },
  goCartText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
