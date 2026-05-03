import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const CHALLENGE = {
  id: "c1",
  title: "Trick Tuesday Challenge",
  description: "Show us your pet's best trick! Post a video with #TrickTuesday and win TailPoints.",
  deadline: "May 7, 2026",
  participants: 342,
  prize: "5,000 TailPoints",
  banner: "https://picsum.photos/seed/challenge/800/300",
  host: "TailoHive Official",
  tags: ["#TrickTuesday", "#PetTricks", "#TailoHive"],
};

const ENTRIES = [
  { id: "e1", user: "Priya Singh", handle: "@priyapets", pet: "Bruno", image: "https://picsum.photos/seed/entry1/300/300", likes: 312, caption: "Bruno can roll over AND shake paws! 🐾" },
  { id: "e2", user: "Amit Kumar", handle: "@amitdog", pet: "Max", image: "https://picsum.photos/seed/entry2/300/300", likes: 278, caption: "Max learned to high-five this week! 🙌" },
  { id: "e3", user: "Sneha Rao", handle: "@snehacats", pet: "Whiskers", image: "https://picsum.photos/seed/entry3/300/300", likes: 221, caption: "Whiskers opens the fridge now 😂" },
];

export default function ChallengeScreen() {
  const { challengeId } = useLocalSearchParams<{ challengeId: string }>();
  const insets = useSafeAreaInsets();
  const [joined, setJoined] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <FlatList
        data={ENTRIES}
        keyExtractor={(i) => i.id}
        numColumns={2}
        key="challenge-grid"
        columnWrapperStyle={{ gap: 8, paddingHorizontal: 12 }}
        contentContainerStyle={{ paddingBottom: bottomPad + 80 }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Banner */}
            <View style={{ position: "relative" }}>
              <TouchableOpacity style={[styles.backBtn, { top: topPad + 12 }]} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
              </TouchableOpacity>
              <Image source={{ uri: CHALLENGE.banner }} style={styles.bannerImg} contentFit="cover" />
              <View style={styles.bannerOverlay} />
            </View>

            {/* Challenge info */}
            <View style={styles.infoCard}>
              <View style={styles.hostRow}>
                <Ionicons name="trophy-outline" size={16} color="#FF7043" />
                <Text style={styles.hostText}>{CHALLENGE.host}</Text>
                <View style={styles.deadlineBadge}>
                  <Ionicons name="timer-outline" size={12} color="#FF9800" />
                  <Text style={styles.deadlineText}>Ends {CHALLENGE.deadline}</Text>
                </View>
              </View>
              <Text style={styles.challengeTitle}>{CHALLENGE.title}</Text>
              <Text style={styles.challengeDesc}>{CHALLENGE.description}</Text>

              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{CHALLENGE.participants}</Text>
                  <Text style={styles.statLabel}>Participants</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{CHALLENGE.prize}</Text>
                  <Text style={styles.statLabel}>Prize Pool</Text>
                </View>
              </View>

              <View style={styles.tagsRow}>
                {CHALLENGE.tags.map((t) => (
                  <View key={t} style={styles.tag}>
                    <Text style={styles.tagText}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>

            <Text style={styles.entriesTitle}>Top Entries</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.entryCard}>
            <Image source={{ uri: item.image }} style={styles.entryImg} contentFit="cover" />
            <View style={styles.entryInfo}>
              <Text style={styles.entryUser}>{item.user}</Text>
              <Text style={styles.entryCaption} numberOfLines={2}>{item.caption}</Text>
              <View style={styles.entryLikes}>
                <Ionicons name="heart" size={13} color="#F44336" />
                <Text style={styles.likesText}>{item.likes}</Text>
              </View>
            </View>
          </View>
        )}
      />

      {/* Join CTA */}
      <View style={[styles.joinBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
        <TouchableOpacity
          style={[styles.joinBtn, joined && { backgroundColor: "#4CAF50" }]}
          onPress={() => setJoined(true)}
        >
          <Ionicons name={joined ? "checkmark-circle" : "trophy-outline"} size={18} color="#FFFFFF" />
          <Text style={styles.joinBtnText}>{joined ? "You've Joined!" : "Join Challenge"}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareBtn}>
          <Ionicons name="share-social-outline" size={20} color="#FF7043" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: { position: "absolute", left: 16, zIndex: 10, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.4)", alignItems: "center", justifyContent: "center" },
  bannerImg: { width: "100%", height: 220 },
  bannerOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, height: 60, backgroundColor: "rgba(0,0,0,0.3)" },
  infoCard: { backgroundColor: "#FFFFFF", margin: 12, borderRadius: 20, padding: 14, gap: 10 },
  hostRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  hostText: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#FF7043", flex: 1 },
  deadlineBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "#FFF3E0", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  deadlineText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FF9800" },
  challengeTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  challengeDesc: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", lineHeight: 21 },
  statsRow: { flexDirection: "row", backgroundColor: "#F5F5F5", borderRadius: 14, padding: 12 },
  stat: { flex: 1, alignItems: "center" },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", marginTop: 2 },
  statDivider: { width: 1, backgroundColor: "#EEEEEE" },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  tag: { backgroundColor: "#FFF3F0", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  tagText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  entriesTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 8 },
  entryCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, overflow: "hidden" },
  entryImg: { width: "100%", height: 140 },
  entryInfo: { padding: 8, gap: 3 },
  entryUser: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  entryCaption: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", lineHeight: 16 },
  entryLikes: { flexDirection: "row", alignItems: "center", gap: 3 },
  likesText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#F44336" },
  joinBar: { flexDirection: "row", gap: 10, paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  joinBtn: { flex: 1, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  joinBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  shareBtn: { width: 50, height: 50, borderRadius: 14, borderWidth: 1.5, borderColor: "#FF7043", alignItems: "center", justifyContent: "center" },
});
