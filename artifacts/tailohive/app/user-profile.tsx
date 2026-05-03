import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_POSTS } from "@/data/mockData";

export default function UserProfileScreen() {
  const insets = useSafeAreaInsets();
  const { userId, name, handle, avatar } = useLocalSearchParams<{
    userId?: string; name?: string; handle?: string; avatar?: string;
  }>();
  const [following, setFollowing] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const userPosts = MOCK_POSTS.filter((p) => p.user_id === userId || p.user_name === name);
  const displayName = name ?? "Pet Lover";
  const displayHandle = handle ?? "@petlover";
  const displayAvatar = avatar ?? `https://picsum.photos/seed/${userId ?? "user"}/200/200`;

  const stats = [
    { label: "Posts", value: userPosts.length.toString() },
    { label: "Followers", value: "1.2K" },
    { label: "Following", value: "348" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={1}>{displayName}</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={22} color="#263238" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={userPosts}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
        ListHeaderComponent={
          <View style={styles.profileSection}>
            {/* Avatar */}
            <View style={styles.avatarRing}>
              <Image source={{ uri: displayAvatar }} style={styles.avatar} contentFit="cover" />
            </View>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.handle}>{displayHandle}</Text>

            {/* Stats */}
            <View style={styles.statsRow}>
              {stats.map((s) => (
                <View key={s.label} style={styles.stat}>
                  <Text style={styles.statNum}>{s.value}</Text>
                  <Text style={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>

            {/* Buttons */}
            <View style={styles.actionBtns}>
              <TouchableOpacity
                style={[styles.followBtn, following && styles.followingBtn]}
                onPress={() => setFollowing((f) => !f)}
                activeOpacity={0.85}
              >
                <Text style={[styles.followBtnText, following && { color: "#263238" }]}>
                  {following ? "Following ✓" : "Follow"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.msgBtn} activeOpacity={0.85}>
                <Ionicons name="chatbubble-outline" size={16} color="#263238" />
                <Text style={styles.msgBtnText}>Message</Text>
              </TouchableOpacity>
            </View>

            {userPosts.length > 0 && (
              <Text style={styles.postsLabel}>{userPosts.length} Post{userPosts.length !== 1 ? "s" : ""}</Text>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ fontSize: 40 }}>📸</Text>
            <Text style={styles.emptyText}>No posts yet</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.postCard}
            onPress={() => router.push(`/community/post/${item.id}` as any)}
            activeOpacity={0.9}
          >
            {item.media_urls.length > 0 && (
              <Image source={{ uri: item.media_urls[0] }} style={styles.postMedia} contentFit="cover" />
            )}
            <View style={styles.postInfo}>
              <Text style={styles.postCaption} numberOfLines={2}>{item.caption}</Text>
              <View style={styles.postMeta}>
                <Ionicons name="heart" size={13} color="#F44336" />
                <Text style={styles.postMetaText}>{item.like_count}</Text>
                <Ionicons name="chatbubble" size={13} color="#757575" style={{ marginLeft: 8 }} />
                <Text style={styles.postMetaText}>{item.comment_count}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", flex: 1, textAlign: "center" },
  profileSection: { backgroundColor: "#FFFFFF", alignItems: "center", paddingBottom: 20, marginBottom: 8 },
  avatarRing: { width: 90, height: 90, borderRadius: 45, borderWidth: 3, borderColor: "#FF7043", overflow: "hidden", marginTop: 20, marginBottom: 12 },
  avatar: { width: "100%", height: "100%" },
  name: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  handle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", marginTop: 4, marginBottom: 16 },
  statsRow: { flexDirection: "row", gap: 32, marginBottom: 20 },
  stat: { alignItems: "center" },
  statNum: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  actionBtns: { flexDirection: "row", gap: 12, marginBottom: 20, paddingHorizontal: 24 },
  followBtn: { flex: 1, backgroundColor: "#FF7043", borderRadius: 12, paddingVertical: 11, alignItems: "center" },
  followingBtn: { backgroundColor: "#F5F5F5", borderWidth: 1.5, borderColor: "#EEEEEE" },
  followBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  msgBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingVertical: 11 },
  msgBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  postsLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", alignSelf: "flex-start", paddingHorizontal: 16 },
  postCard: { backgroundColor: "#FFFFFF", marginHorizontal: 12, marginBottom: 10, borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  postMedia: { width: "100%", height: 200 },
  postInfo: { padding: 12 },
  postCaption: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#1A1A1A", lineHeight: 18 },
  postMeta: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 4 },
  postMetaText: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575" },
  empty: { alignItems: "center", paddingTop: 40, gap: 8 },
  emptyText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" },
});
