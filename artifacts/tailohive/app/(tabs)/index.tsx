import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { MOCK_PETS, MOCK_PRODUCTS } from "@/data/mockData";
import { Ionicons } from "@expo/vector-icons";

const BANNERS = [
  {
    id: "b1", emoji: "⚡", title: "Flash Sale", subtitle: "Up to 50% off pet essentials", badge: "TODAY ONLY",
    colors: ["#FF7043", "#E64A19"] as [string, string], route: "/flash-sale", accent: "#FFD600",
  },
  {
    id: "b2", emoji: "✨", title: "New Arrivals", subtitle: "Fresh collection for your furball", badge: "JUST IN",
    colors: ["#4DB6AC", "#00796B"] as [string, string], route: "/shop", accent: "#B2DFD8",
  },
  {
    id: "b3", emoji: "🩺", title: "Vet at Home", subtitle: "Talk to certified vets instantly", badge: "24/7 CARE",
    colors: ["#5C6BC0", "#3949AB"] as [string, string], route: "/vet-consult", accent: "#C5CAE9",
  },
  {
    id: "b4", emoji: "🐾", title: "PawCommunity", subtitle: "48K+ pet lovers, join today", badge: "TRENDING",
    colors: ["#263238", "#37474F"] as [string, string], route: "/(tabs)/community", accent: "#B2DFD8",
  },
];

function BannerSlider() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatRef = useRef<FlatList>(null);
  const [current, setCurrent] = useState(0);
  const sliderW = width - 32;

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (current + 1) % BANNERS.length;
      flatRef.current?.scrollToIndex({ index: next, animated: true });
      setCurrent(next);
    }, 3500);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <View style={{ marginHorizontal: 16, marginBottom: 20 }}>
      <FlatList
        ref={flatRef}
        data={BANNERS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(i) => i.id}
        snapToAlignment="start"
        decelerationRate="fast"
        snapToInterval={sliderW + 12}
        contentContainerStyle={{ gap: 12 }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.x / (sliderW + 12));
          setCurrent(idx);
        }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ width: sliderW, borderRadius: 20, overflow: "hidden" }}
            onPress={() => router.push(item.route as any)}
            activeOpacity={0.92}
          >
            <LinearGradient colors={item.colors} style={styles.bannerCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <View style={styles.bannerContent}>
                <View style={[styles.bannerBadge, { backgroundColor: item.accent + "30" }]}>
                  <Text style={[styles.bannerBadgeText, { color: item.accent }]}>{item.badge}</Text>
                </View>
                <Text style={styles.bannerTitle}>{item.title}</Text>
                <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
                <View style={[styles.bannerBtn, { backgroundColor: item.accent + "25", borderColor: item.accent + "50", borderWidth: 1 }]}>
                  <Text style={[styles.bannerBtnText, { color: "#FFFFFF" }]}>Explore →</Text>
                </View>
              </View>
              <Text style={styles.bannerEmoji}>{item.emoji}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      />
      {/* Dots */}
      <View style={styles.dotsRow}>
        {BANNERS.map((_, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => { flatRef.current?.scrollToIndex({ index: i, animated: true }); setCurrent(i); }}
          >
            <Animated.View
              style={[
                styles.dot,
                i === current ? styles.dotActive : styles.dotInactive,
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const { width } = Dimensions.get("window");

function CountdownTimer() {
  const [secs, setSecs] = useState(3600 * 4 + 23 * 60 + 47);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const h = Math.floor(secs / 3600).toString().padStart(2, "0");
  const m = Math.floor((secs % 3600) / 60).toString().padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return (
    <View style={styles.timerRow}>
      {[h, m, s].map((val, i) => (
        <React.Fragment key={i}>
          <View style={styles.timerBox}>
            <Text style={styles.timerNum}>{val}</Text>
          </View>
          {i < 2 && <Text style={styles.timerColon}>:</Text>}
        </React.Fragment>
      ))}
    </View>
  );
}

function ProductCard({ item }: { item: typeof MOCK_PRODUCTS[0] }) {
  const { addItem, updateQuantity, items } = useCart();
  const cartItem = items.find((i) => i.product_id === item.id);
  const qty = cartItem?.quantity ?? 0;
  const pressAnim = useRef(new Animated.Value(1)).current;

  const onPress = () => {
    Animated.sequence([
      Animated.timing(pressAnim, { toValue: 0.93, duration: 80, useNativeDriver: true }),
      Animated.timing(pressAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
    ]).start();
    router.push(`/product/${item.id}`);
  };

  const handleAdd = () => {
    addItem({ product_id: item.id, product_name: item.name, product_image: item.images[0], brand: item.brand, price: item.price, quantity: 1 });
  };

  return (
    <Animated.View style={[styles.productCard, { transform: [{ scale: pressAnim }] }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.95}>
        {item.is_flash_sale && (
          <View style={styles.saleBadge}>
            <Text style={styles.saleBadgeText}>{item.discount_pct}% OFF</Text>
          </View>
        )}
        <View style={styles.productImgBox}>
          <Image source={{ uri: item.images[0] }} style={styles.productImg} contentFit="cover" />
        </View>
        <View style={styles.productInfo}>
          <Text style={styles.productBrand}>{item.brand}</Text>
          <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <Text style={styles.starIcon}>★</Text>
            <Text style={styles.ratingText}>{item.rating} ({item.review_count})</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.price}>₹{item.price}</Text>
            <Text style={styles.originalPrice}>₹{item.original_price}</Text>
          </View>
        </View>
      </TouchableOpacity>
      {qty === 0 ? (
        <TouchableOpacity style={styles.addCartBtn} onPress={handleAdd} activeOpacity={0.8}>
          <Text style={styles.addCartIcon}>+</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.cardStepper}>
          <TouchableOpacity style={styles.stepperBtn} onPress={() => updateQuantity(cartItem!.id, qty - 1)}>
            <Text style={styles.stepperBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.stepperQty}>{qty}</Text>
          <TouchableOpacity style={styles.stepperBtn} onPress={() => updateQuantity(cartItem!.id, qty + 1)}>
            <Text style={styles.stepperBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      )}
    </Animated.View>
  );
}

function CategoryTile({ icon, label, color, onPress }: { icon: string; label: string; color: string; onPress?: () => void }) {
  return (
    <TouchableOpacity style={[styles.catTile, { backgroundColor: color }]} activeOpacity={0.8}
      onPress={onPress ?? (() => router.push("/shop" as any))}>
      <View style={styles.catIconBg}>
        <Ionicons name={icon as any} size={26} color="#FF7043" />
      </View>
      <Text style={styles.catLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const SERVICE_ROUTES: Record<string, string> = {
  Grooming: "/grooming",
  "Vet Consult": "/vet-consult",
  Boarding: "/boarding",
  "Dog Walking": "/dog-walking",
};

function ServiceTile({ icon, label, color }: { icon: string; label: string; color: string }) {
  return (
    <TouchableOpacity style={[styles.serviceTile, { backgroundColor: color }]} activeOpacity={0.8} onPress={() => router.push(SERVICE_ROUTES[label] as any)}>
      <View style={styles.serviceIconBg}>
        <Ionicons name={icon as any} size={24} color="#263238" />
      </View>
      <Text style={styles.serviceLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { itemCount } = useCart();
  const [refreshing, setRefreshing] = useState(false);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = 64 + (Platform.OS === "web" ? 34 : insets.bottom);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1000));
    setRefreshing(false);
  };

  return (
    <View style={[styles.screen]}>
      {/* Top Bar */}
      <View style={[styles.topBar, { paddingTop: topPad + 12 }]}>
        <View style={styles.topLeft}>
          <Text style={styles.topPaw}>🐾</Text>
          <Text style={styles.topBrand}>TailoHive</Text>
        </View>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push("/notifications" as any)}>
            <Ionicons name="notifications-outline" size={22} color="#263238" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push("/cart" as any)}>
            <Ionicons name="bag-outline" size={22} color="#263238" />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF7043" />}
      >
        {/* Pet Stories */}
        <FlatList
          data={MOCK_PETS}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storiesRow}
          keyExtractor={(i) => i.id}
          ListHeaderComponent={
            <TouchableOpacity style={styles.storyItem} activeOpacity={0.8} onPress={() => router.push("/pets" as any)}>
              <View style={[styles.storyRing, { borderStyle: "dashed", borderColor: "#BDBDBD" }]}>
                <View style={styles.addPetCircle}>
                  <Text style={styles.addPetPlus}>+</Text>
                </View>
              </View>
              <Text style={styles.storyName}>Add Pet</Text>
            </TouchableOpacity>
          }
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.storyItem} activeOpacity={0.8} onPress={() => router.push("/pets" as any)}>
              <View style={styles.storyRing}>
                <Image
                  source={{ uri: item.avatar_url || "https://picsum.photos/seed/pet/80/80" }}
                  style={styles.storyAvatar}
                  contentFit="cover"
                />
              </View>
              <Text style={styles.storyName} numberOfLines={1}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />

        {/* Animated Banner Slider */}
        <BannerSlider />

        {/* Essentials Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore Essentials</Text>
            <TouchableOpacity onPress={() => router.push("/shop" as any)}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.catGrid}>
            <CategoryTile icon="restaurant" label="Pet Food" color="#E0F2F1" onPress={() => router.push("/category/pet-food" as any)} />
            <CategoryTile icon="football" label="Fun Toys" color="#FFF3F0" onPress={() => router.push("/category/toys" as any)} />
            <CategoryTile icon="gift" label="Treats" color="#E0F2F1" onPress={() => router.push("/category/treats" as any)} />
            <CategoryTile icon="medkit" label="Care" color="#FFF3F0" onPress={() => router.push("/category/care" as any)} />
          </View>
        </View>

        {/* Quick Links Row */}
        <View style={styles.section}>
          <View style={{ flexDirection: "row", gap: 10 }}>
            {[
              { icon: "paw-outline", label: "Breed Guide", route: "/breed-guide", color: "#E0F2F1" },
              { icon: "calculator-outline", label: "Nutrition Calc", route: "/nutrition-calculator", color: "#FFF3F0" },
              { icon: "trophy-outline", label: "Leaderboard", route: "/leaderboard", color: "#FFF8E1" },
              { icon: "locate-outline", label: "Pet GPS", route: "/pet-gps", color: "#E8F5E9" },
            ].map((q) => (
              <TouchableOpacity key={q.label} style={[styles.quickCard, { backgroundColor: q.color }]} onPress={() => router.push(q.route as any)} activeOpacity={0.85}>
                <Ionicons name={q.icon as any} size={20} color="#FF7043" />
                <Text style={styles.quickLabel}>{q.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Flash Sale Strip */}
        <TouchableOpacity
          style={styles.flashStrip}
          activeOpacity={0.88}
          onPress={() => router.push("/flash-sale" as any)}
        >
          <View style={styles.flashLeft}>
            <Ionicons name="flash" size={20} color="#FFD600" />
            <Text style={styles.flashTitle}>Flash Sale</Text>
          </View>
          <CountdownTimer />
        </TouchableOpacity>

        {/* Best Sellers */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Best Sellers</Text>
            <TouchableOpacity onPress={() => router.push("/shop" as any)}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={MOCK_PRODUCTS}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(i) => i.id}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
            renderItem={({ item }) => (
              <ProductCard item={item} />
            )}
          />
        </View>

        {/* Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Pet Services</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>Book Now</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.serviceGrid}>
            <ServiceTile icon="cut" label="Grooming" color="#E0F2F1" />
            <ServiceTile icon="medical" label="Vet Consult" color="#FFF3F0" />
            <ServiceTile icon="home" label="Boarding" color="#E0F2F1" />
            <ServiceTile icon="walk" label="Dog Walking" color="#FFF3F0" />
          </View>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Arrivals</Text>
            <TouchableOpacity onPress={() => router.push("/shop" as any)}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={[...MOCK_PRODUCTS].reverse()}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(i) => `new-${i.id}`}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
            renderItem={({ item }) => (
              <ProductCard item={item} />
            )}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  topLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  topPaw: { fontSize: 20 },
  topBrand: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  topRight: { flexDirection: "row", gap: 4 },
  iconBtn: { padding: 8, position: "relative" },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#FF7043",
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#FFF", fontSize: 10, fontFamily: "Nunito_700Bold" },
  storiesRow: { paddingHorizontal: 16, paddingVertical: 14, gap: 14 },
  storyItem: { alignItems: "center", width: 66 },
  storyRing: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 2.5,
    borderColor: "#FF7043",
    padding: 2,
    marginBottom: 4,
  },
  storyAvatar: { width: "100%", height: "100%", borderRadius: 28 },
  addPetCircle: {
    width: "100%",
    height: "100%",
    borderRadius: 28,
    backgroundColor: "#F5F5F5",
    alignItems: "center",
    justifyContent: "center",
  },
  addPetPlus: { fontSize: 22, color: "#FF7043", fontFamily: "Nunito_700Bold" },
  storyName: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#1A1A1A", textAlign: "center" },
  heroBanner: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: "hidden",
    height: 200,
    marginBottom: 20,
  },
  heroImg: { position: "absolute", width: "100%", height: "100%" },
  heroGradient: { position: "absolute", bottom: 0, left: 0, right: 0, height: 140 },
  heroContent: { position: "absolute", bottom: 16, left: 16 },
  heroBadge: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, alignSelf: "flex-start", marginBottom: 8 },
  heroBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFF", letterSpacing: 1 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FFFFFF", lineHeight: 28, marginBottom: 10 },
  heroBtn: { backgroundColor: "#FF7043", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7, alignSelf: "flex-start" },
  heroBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, marginBottom: 12 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 17, color: "#1A1A1A" },
  viewAll: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  catGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 12 },
  catTile: {
    width: (width - 44) / 2,
    height: 100,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  catIconBg: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  catLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  flashStrip: {
    marginHorizontal: 16,
    backgroundColor: "#263238",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  flashLeft: { flexDirection: "row", alignItems: "center", gap: 8 },
  flashTitle: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  timerRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  timerBox: {
    backgroundColor: "#FF7043",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    minWidth: 36,
    alignItems: "center",
  },
  timerNum: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  timerColon: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  serviceGrid: { flexDirection: "row", flexWrap: "wrap", paddingHorizontal: 16, gap: 12 },
  serviceTile: {
    width: (width - 44) / 2,
    height: 90,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  serviceIconBg: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  serviceLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  productCard: {
    width: 160,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  saleBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    zIndex: 10,
    backgroundColor: "#FF7043",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  saleBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFF" },
  productImgBox: { width: "100%", height: 140, backgroundColor: "#F5F5F5" },
  productImg: { width: "100%", height: "100%" },
  productInfo: { padding: 10, paddingBottom: 32 },
  productBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", letterSpacing: 0.5, textTransform: "uppercase" },
  productName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", marginTop: 2, lineHeight: 18 },
  ratingRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 4 },
  starIcon: { color: "#FFC107", fontSize: 12 },
  ratingText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  originalPrice: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textDecorationLine: "line-through" },
  addCartBtn: {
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
  addCartIcon: { color: "#FFFFFF", fontSize: 18, fontFamily: "Nunito_700Bold", lineHeight: 20 },
  cardStepper: { position: "absolute", bottom: 8, right: 4, flexDirection: "row", alignItems: "center", backgroundColor: "#FF7043", borderRadius: 10, overflow: "hidden" },
  stepperBtn: { width: 26, height: 26, alignItems: "center", justifyContent: "center" },
  stepperBtnText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF", lineHeight: 20 },
  stepperQty: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF", paddingHorizontal: 3, minWidth: 18, textAlign: "center" },
  quickCard: { flex: 1, alignItems: "center", gap: 6, borderRadius: 14, paddingVertical: 12, paddingHorizontal: 4 },
  quickLabel: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#263238", textAlign: "center" },
  bannerCard: { height: 160, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 16 },
  bannerContent: { flex: 1, gap: 6 },
  bannerBadge: { alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  bannerBadgeText: { fontFamily: "Nunito_800ExtraBold", fontSize: 10, letterSpacing: 1 },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FFFFFF" },
  bannerSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "rgba(255,255,255,0.85)", lineHeight: 18 },
  bannerBtn: { alignSelf: "flex-start", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginTop: 4 },
  bannerBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12 },
  bannerEmoji: { fontSize: 56, marginLeft: 10 },
  dotsRow: { flexDirection: "row", justifyContent: "center", gap: 6, marginTop: 10 },
  dot: { borderRadius: 4, height: 6 },
  dotActive: { backgroundColor: "#FF7043", width: 20 },
  dotInactive: { backgroundColor: "#EEEEEE", width: 6 },
});
