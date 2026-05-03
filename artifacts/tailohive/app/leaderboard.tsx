import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const LEADERS = [
  { rank: 1, name: "Priya Singh", handle: "@priyapets", points: 12450, avatar: "https://picsum.photos/seed/lead1/80/80", badge: "🥇", tier: "Platinum" },
  { rank: 2, name: "Amit Kumar", handle: "@amitdog", points: 10320, avatar: "https://picsum.photos/seed/lead2/80/80", badge: "🥈", tier: "Gold" },
  { rank: 3, name: "Sneha Rao", handle: "@snehacats", points: 9870, avatar: "https://picsum.photos/seed/lead3/80/80", badge: "🥉", tier: "Gold" },
  { rank: 4, name: "Rahul Sharma", handle: "@rahulpets", points: 2850, avatar: "https://picsum.photos/seed/lead4/80/80", badge: "4️⃣", tier: "Silver", is_me: true },
  { rank: 5, name: "Divya Nair", handle: "@divyaparent", points: 2650, avatar: "https://picsum.photos/seed/lead5/80/80", badge: "5️⃣", tier: "Silver" },
  { rank: 6, name: "Karan Mehta", handle: "@karandogs", points: 2100, avatar: "https://picsum.photos/seed/lead6/80/80", badge: "6️⃣", tier: "Bronze" },
];

const PERIODS = ["This Week", "This Month", "All Time"];

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const [period, setPeriod] = useState("This Month");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  const top3 = LEADERS.slice(0, 3);
  const rest = LEADERS.slice(3);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <LinearGradient colors={["#FF7043", "#E64A19"]} style={[styles.headerGrad, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>TailPoints Leaderboard</Text>
      </LinearGradient>

      <FlatList
        data={rest}
        keyExtractor={(i) => String(i.rank)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        ListHeaderComponent={
          <>
            {/* Period filter */}
            <View style={styles.periodRow}>
              {PERIODS.map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[styles.periodBtn, period === p && styles.periodBtnActive]}
                  onPress={() => setPeriod(p)}
                >
                  <Text style={[styles.periodText, period === p && styles.periodTextActive]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Top 3 podium */}
            <View style={styles.podium}>
              {/* 2nd */}
              <View style={[styles.podiumItem, { marginTop: 24 }]}>
                <Text style={styles.podiumBadge}>{top3[1].badge}</Text>
                <Image source={{ uri: top3[1].avatar }} style={styles.podiumAvatar2} contentFit="cover" />
                <Text style={styles.podiumName}>{top3[1].name.split(" ")[0]}</Text>
                <Text style={styles.podiumPoints}>{top3[1].points.toLocaleString()}</Text>
                <View style={[styles.podiumBase, { backgroundColor: "#9E9E9E", height: 60 }]}>
                  <Text style={styles.podiumRank}>2</Text>
                </View>
              </View>

              {/* 1st */}
              <View style={styles.podiumItem}>
                <Text style={{ fontSize: 20 }}>👑</Text>
                <Text style={styles.podiumBadge}>{top3[0].badge}</Text>
                <Image source={{ uri: top3[0].avatar }} style={styles.podiumAvatar1} contentFit="cover" />
                <Text style={styles.podiumName}>{top3[0].name.split(" ")[0]}</Text>
                <Text style={styles.podiumPoints}>{top3[0].points.toLocaleString()}</Text>
                <View style={[styles.podiumBase, { backgroundColor: "#FFC107", height: 80 }]}>
                  <Text style={styles.podiumRank}>1</Text>
                </View>
              </View>

              {/* 3rd */}
              <View style={[styles.podiumItem, { marginTop: 40 }]}>
                <Text style={styles.podiumBadge}>{top3[2].badge}</Text>
                <Image source={{ uri: top3[2].avatar }} style={styles.podiumAvatar2} contentFit="cover" />
                <Text style={styles.podiumName}>{top3[2].name.split(" ")[0]}</Text>
                <Text style={styles.podiumPoints}>{top3[2].points.toLocaleString()}</Text>
                <View style={[styles.podiumBase, { backgroundColor: "#CD7F32", height: 44 }]}>
                  <Text style={styles.podiumRank}>3</Text>
                </View>
              </View>
            </View>

            <Text style={styles.rankingsTitle}>Full Rankings</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={[styles.rankRow, item.is_me && styles.rankRowMe]}>
            <Text style={styles.rankBadge}>{item.badge}</Text>
            <Image source={{ uri: item.avatar }} style={styles.rankAvatar} contentFit="cover" />
            <View style={{ flex: 1 }}>
              <Text style={styles.rankName}>{item.name} {item.is_me && "(You)"}</Text>
              <Text style={styles.rankHandle}>{item.handle}</Text>
            </View>
            <View style={styles.rankRight}>
              <Text style={styles.rankPoints}>{item.points.toLocaleString()}</Text>
              <View style={[styles.tierBadge, { backgroundColor: item.tier === "Silver" ? "#E0E0E0" : "#E8F5E9" }]}>
                <Text style={styles.tierText}>{item.tier}</Text>
              </View>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: "#EEEEEE", marginLeft: 72 }} />}
        style={{ backgroundColor: "#FFFFFF" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerGrad: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 16, gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#FFFFFF", flex: 1 },
  periodRow: { flexDirection: "row", backgroundColor: "#EEEEEE", margin: 16, borderRadius: 14, padding: 3 },
  periodBtn: { flex: 1, paddingVertical: 9, borderRadius: 12, alignItems: "center" },
  periodBtnActive: { backgroundColor: "#FFFFFF" },
  periodText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  periodTextActive: { color: "#FF7043" },
  podium: { flexDirection: "row", justifyContent: "center", alignItems: "flex-end", paddingHorizontal: 16, gap: 8, marginBottom: 16 },
  podiumItem: { alignItems: "center", flex: 1 },
  podiumBadge: { fontSize: 24, marginBottom: 4 },
  podiumAvatar1: { width: 64, height: 64, borderRadius: 32, borderWidth: 3, borderColor: "#FFC107", backgroundColor: "#F5F5F5" },
  podiumAvatar2: { width: 52, height: 52, borderRadius: 26, borderWidth: 2, borderColor: "#9E9E9E", backgroundColor: "#F5F5F5" },
  podiumName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", marginTop: 4, textAlign: "center" },
  podiumPoints: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043", marginBottom: 4 },
  podiumBase: { width: "100%", borderRadius: 10, alignItems: "center", justifyContent: "center" },
  podiumRank: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#FFFFFF" },
  rankingsTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  rankRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: "#FFFFFF" },
  rankRowMe: { backgroundColor: "#FFF3F0" },
  rankBadge: { fontSize: 20, width: 28, textAlign: "center" },
  rankAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#F5F5F5" },
  rankName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  rankHandle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 1 },
  rankRight: { alignItems: "flex-end", gap: 3 },
  rankPoints: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  tierBadge: { borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3 },
  tierText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#757575" },
});
