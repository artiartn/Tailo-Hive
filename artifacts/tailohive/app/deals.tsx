import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { MOCK_PRODUCTS } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";

const { width } = Dimensions.get("window");
const CARD_W = (width - 40) / 2;

const DEAL_CATEGORIES = [
  { id: "flash", label: "⚡ Flash", color: "#FF7043" },
  { id: "food", label: "🍖 Food", color: "#FF9800" },
  { id: "toys", label: "🧸 Toys", color: "#9C27B0" },
  { id: "grooming", label: "✂️ Grooming", color: "#4DB6AC" },
  { id: "clearance", label: "🏷️ Clearance", color: "#F44336" },
];

function CountdownTimer({ endsAt }: { endsAt: number }) {
  const [remaining, setRemaining] = useState(endsAt - Date.now());
  useEffect(() => {
    const t = setInterval(() => setRemaining(endsAt - Date.now()), 1000);
    return () => clearInterval(t);
  }, [endsAt]);
  const hours = Math.floor((remaining / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((remaining / (1000 * 60)) % 60);
  const secs = Math.floor((remaining / 1000) % 60);
  const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");
  return (
    <View style={styles.timer}>
      {[pad(hours), pad(mins), pad(secs)].map((v, i) => (
        <React.Fragment key={i}>
          <View style={styles.timerBox}><Text style={styles.timerNum}>{v}</Text></View>
          {i < 2 && <Text style={styles.timerColon}>:</Text>}
        </React.Fragment>
      ))}
    </View>
  );
}

export default function DealsScreen() {
  const insets = useSafeAreaInsets();
  const { addItem: addToCart } = useCart();
  const [activeCategory, setActiveCategory] = useState("flash");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;
  const flashEnds = Date.now() + 2 * 60 * 60 * 1000 + 35 * 60 * 1000;

  const deals = MOCK_PRODUCTS.filter((p) => p.discount_pct > 0).slice(0, 8);
  const allProducts = deals.length > 0 ? deals : MOCK_PRODUCTS.slice(0, 8);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Today's Deals</Text>
        <TouchableOpacity onPress={() => router.push("/search" as any)}>
          <Ionicons name="search-outline" size={22} color="#263238" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={allProducts}
        numColumns={2}
        key="deals-grid"
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ paddingHorizontal: 14, paddingBottom: bottomPad, gap: 12 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Hero flash deal banner */}
            <LinearGradient colors={["#FF7043", "#E64A19"]} style={styles.flashBanner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
              <View>
                <Text style={styles.flashLabel}>⚡ FLASH DEAL</Text>
                <Text style={styles.flashTitle}>Ends in</Text>
                <CountdownTimer endsAt={flashEnds} />
              </View>
              <View style={styles.flashSave}>
                <Text style={styles.flashSaveNum}>40%</Text>
                <Text style={styles.flashSaveLabel}>OFF</Text>
              </View>
            </LinearGradient>

            {/* Category pills */}
            <FlatList
              horizontal
              data={DEAL_CATEGORIES}
              keyExtractor={(i) => i.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.catChip, activeCategory === item.id && { backgroundColor: item.color }]}
                  onPress={() => setActiveCategory(item.id)}
                >
                  <Text style={[styles.catChipText, activeCategory === item.id && { color: "#FFFFFF" }]}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />

            {/* Offer banners */}
            <View style={styles.offerRow}>
              {[
                { label: "Buy 2 Get 1 Free", sub: "On all dry food", bg: "#E0F2F1" },
                { label: "Free Delivery", sub: "Orders over ₹499", bg: "#FFF3F0" },
              ].map((o) => (
                <View key={o.label} style={[styles.offerCard, { backgroundColor: o.bg }]}>
                  <Text style={styles.offerLabel}>{o.label}</Text>
                  <Text style={styles.offerSub}>{o.sub}</Text>
                </View>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Hot Deals Today</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.dealCard}
            onPress={() => router.push(`/product/${item.id}` as any)}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.images[0] }} style={styles.dealImg} contentFit="cover" />
            {item.discount_pct > 0 ? (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{item.discount_pct}% OFF</Text>
              </View>
            ) : (
              <View style={[styles.discountBadge, { backgroundColor: "#263238" }]}>
                <Text style={styles.discountText}>Deal</Text>
              </View>
            )}
            <View style={styles.dealInfo}>
              <Text style={styles.dealBrand}>{item.brand}</Text>
              <Text style={styles.dealName} numberOfLines={2}>{item.name}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.dealPrice}>₹{item.price}</Text>
                {item.original_price > item.price && (
                  <Text style={styles.mrp}>₹{item.original_price}</Text>
                )}
              </View>
              <TouchableOpacity
                style={styles.addBtn}
                onPress={() => addToCart({ product_id: item.id, product_name: item.name, product_image: item.images[0], brand: item.brand, price: item.price, quantity: 1 })}
              >
                <Text style={styles.addBtnText}>Add to Cart</Text>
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
  flashBanner: { borderRadius: 20, padding: 20, flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  flashLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "rgba(255,255,255,0.9)", marginBottom: 4 },
  flashTitle: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#FFFFFF", marginBottom: 6 },
  timer: { flexDirection: "row", alignItems: "center", gap: 4 },
  timerBox: { backgroundColor: "rgba(255,255,255,0.25)", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4, minWidth: 36, alignItems: "center" },
  timerNum: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FFFFFF" },
  timerColon: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#FFFFFF" },
  flashSave: { alignItems: "center" },
  flashSaveNum: { fontFamily: "Fraunces_700Bold", fontSize: 48, color: "#FFFFFF" },
  flashSaveLabel: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#FFCCBC", marginTop: -8 },
  catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  catChipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  offerRow: { flexDirection: "row", gap: 10 },
  offerCard: { flex: 1, borderRadius: 14, padding: 12, gap: 3 },
  offerLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  offerSub: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A" },
  dealCard: { width: CARD_W, backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  dealImg: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  discountBadge: { position: "absolute", top: 8, left: 8, backgroundColor: "#FF7043", borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3 },
  discountText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFFFFF" },
  dealInfo: { padding: 10, gap: 3 },
  dealBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  dealName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 17 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  dealPrice: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  mrp: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textDecorationLine: "line-through" },
  addBtn: { backgroundColor: "#FF7043", borderRadius: 8, paddingVertical: 7, alignItems: "center", marginTop: 2 },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
