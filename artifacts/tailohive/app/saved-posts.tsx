import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_POSTS } from "@/data/mockData";

export default function SavedPostsScreen() {
  const insets = useSafeAreaInsets();
  const [saved, setSaved] = useState(MOCK_POSTS.filter((p) => p.is_bookmarked));
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const remove = (id: string) => setSaved((s) => s.filter((p) => p.id !== id));

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Saved Posts</Text>
        <Text style={styles.count}>{saved.length} saved</Text>
      </View>

      {saved.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 64 }}>🔖</Text>
          <Text style={styles.emptyTitle}>No saved posts yet</Text>
          <Text style={styles.emptySub}>Bookmark posts from the Community feed to find them here</Text>
          <TouchableOpacity style={styles.browseBtn} onPress={() => router.push("/(tabs)/community" as any)}>
            <Text style={styles.browseBtnText}>Browse Community</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={saved}
          keyExtractor={(i) => i.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => router.push(`/community/post/${item.id}` as any)} activeOpacity={0.88}>
              {item.media_urls.length > 0 && (
                <Image source={{ uri: item.media_urls[0] }} style={styles.cardImg} contentFit="cover" />
              )}
              <View style={styles.cardBody}>
                <View style={styles.userRow}>
                  <Image source={{ uri: item.user_avatar }} style={styles.avatar} contentFit="cover" />
                  <View>
                    <Text style={styles.userName}>{item.user_name}</Text>
                    <Text style={styles.userHandle}>{item.user_handle}</Text>
                  </View>
                  <TouchableOpacity onPress={() => remove(item.id)} style={styles.unsaveBtn}>
                    <Ionicons name="bookmark" size={18} color="#FF7043" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.caption} numberOfLines={2}>{item.caption}</Text>
                <View style={styles.actions}>
                  <Text style={styles.stat}>❤️ {item.like_count}</Text>
                  <Text style={styles.stat}>💬 {item.comment_count}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  count: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 10 },
  emptyTitle: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  emptySub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center", lineHeight: 22 },
  browseBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 12, marginTop: 8 },
  browseBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  cardImg: { width: "100%", height: 180 },
  cardBody: { padding: 14, gap: 8 },
  userRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F5F5F5" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  userHandle: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  unsaveBtn: { marginLeft: "auto" },
  caption: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  actions: { flexDirection: "row", gap: 14 },
  stat: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
});
