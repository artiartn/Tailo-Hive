import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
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
const FLASH_PRODUCTS = MOCK_PRODUCTS.filter((p) => p.is_flash_sale);

function getStockLeft(id: string): number {
  const charSum = id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return (charSum % 12) + 2;
}

function getStockPct(id: string): number {
  const charSum = id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return ((charSum % 40) + 55);
}

function Timer() {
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
      {[h, ":", m, ":", s].map((v, i) => (
        <Text key={i} style={v === ":" ? styles.colon : styles.timerNum}>{v}</Text>
      ))}
    </View>
  );
}

export default function FlashSaleScreen() {
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const CARD_W = (width - 36) / 2;

  const handleAdd = (item: typeof MOCK_PRODUCTS[0]) => {
    addItem({ product_id: item.id, product_name: item.name, product_image: item.images[0], brand: item.brand, price: item.price, quantity: 1 });
    setAddedIds((prev) => new Set([...prev, item.id]));
    setTimeout(() => setAddedIds((prev) => { const next = new Set(prev); next.delete(item.id); return next; }), 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#263238" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <View>
          <View style={styles.flashTitle}>
            <Ionicons name="flash" size={20} color="#FFD600" />
            <Text style={styles.title}>Flash Sale</Text>
          </View>
          <Text style={styles.subtitle}>Ends in</Text>
        </View>
        <Timer />
      </View>

      <View style={styles.listContainer}>
        <FlatList
          data={FLASH_PRODUCTS.length > 0 ? FLASH_PRODUCTS : MOCK_PRODUCTS.slice(0, 6)}
          numColumns={2}
          key="flash-grid"
          columnWrapperStyle={{ gap: 8 }}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const stockLeft = getStockLeft(item.id);
            const stockPct = getStockPct(item.id);
            const isCritical = stockLeft <= 5;
            const added = addedIds.has(item.id);
            return (
              <TouchableOpacity
                style={[styles.card, { width: CARD_W }]}
                onPress={() => router.push(`/product/${item.id}` as any)}
                activeOpacity={0.9}
              >
                <View style={styles.offBadge}>
                  <Ionicons name="flash" size={10} color="#FFD600" />
                  <Text style={styles.offText}>{item.discount_pct}% OFF</Text>
                </View>
                <Image source={{ uri: item.images[0] }} style={styles.img} contentFit="cover" />
                <View style={styles.info}>
                  <Text style={styles.brand}>{item.brand}</Text>
                  <Text style={styles.name} numberOfLines={2}>{item.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{item.price}</Text>
                    <Text style={styles.origPrice}>₹{item.original_price}</Text>
                  </View>

                  {/* Stock bar */}
                  <View style={styles.stockBar}>
                    <View style={[styles.stockFill, { width: `${stockPct}%` as any, backgroundColor: isCritical ? "#F44336" : "#FF7043" }]} />
                  </View>
                  <View style={styles.stockRow}>
                    <Text style={[styles.stockText, isCritical && styles.stockCritical]}>
                      {isCritical ? `🔥 Only ${stockLeft} left!` : `⚡ ${stockLeft} left`}
                    </Text>
                    <Text style={styles.soldText}>{stockPct}% sold</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={[styles.addBtn, added && { backgroundColor: "#4CAF50" }]}
                  onPress={() => handleAdd(item)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.addText}>{added ? "Added ✓" : "Add to Cart"}</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
          keyExtractor={(i) => i.id}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  flashTitle: { flexDirection: "row", alignItems: "center", gap: 4 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#FFFFFF" },
  subtitle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 2 },
  timerRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  timerNum: {
    backgroundColor: "#FF7043",
    color: "#FFFFFF",
    fontFamily: "Nunito_700Bold",
    fontSize: 18,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 34,
    textAlign: "center",
  },
  colon: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#FFFFFF" },
  listContainer: { flex: 1, backgroundColor: "#F5F5F5", borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: "hidden" },
  grid: { padding: 12, gap: 8 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  offBadge: { position: "absolute", top: 8, left: 8, zIndex: 10, flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "#263238", borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3 },
  offText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFD600" },
  img: { width: "100%", height: 130, backgroundColor: "#F5F5F5" },
  info: { padding: 10 },
  brand: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#757575", textTransform: "uppercase" },
  name: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18, marginTop: 2 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  price: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  origPrice: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textDecorationLine: "line-through" },
  stockBar: { height: 5, backgroundColor: "#F0F0F0", borderRadius: 3, overflow: "hidden", marginTop: 8 },
  stockFill: { height: "100%", borderRadius: 3 },
  stockRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 4 },
  stockText: { fontFamily: "Nunito_600SemiBold", fontSize: 10, color: "#FF7043" },
  stockCritical: { color: "#F44336" },
  soldText: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#BDBDBD" },
  addBtn: { backgroundColor: "#FF7043", marginHorizontal: 8, marginBottom: 8, borderRadius: 10, paddingVertical: 9, alignItems: "center" },
  addText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
