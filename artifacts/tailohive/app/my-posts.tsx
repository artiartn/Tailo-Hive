import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_POSTS } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";

const { width } = Dimensions.get("window");
const IMG_SIZE = (width - 3) / 3;

const TABS = ["Posts", "Q&A", "Reviews"];

export default function MyPostsScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const myPosts = MOCK_POSTS.filter((_, i) => i % 3 === 0);
  const myQA = MOCK_POSTS.filter((_, i) => i % 3 === 1);

  const currentData = activeTab === 0 ? myPosts : activeTab === 1 ? myQA : [];

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Posts</Text>
        <TouchableOpacity onPress={() => router.push("/create-post" as any)}>
          <Ionicons name="add" size={24} color="#FF7043" />
        </TouchableOpacity>
      </View>

      {/* Profile mini */}
      <View style={styles.profileBar}>
        <View style={styles.avatarCircle}>
          {user?.avatar_url ? (
            <Image source={{ uri: user.avatar_url }} style={{ width: "100%", height: "100%", borderRadius: 30 }} contentFit="cover" />
          ) : (
            <Text style={{ color: "#FFFFFF", fontFamily: "Nunito_700Bold", fontSize: 20 }}>{user?.name?.[0] ?? "U"}</Text>
          )}
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.profileName}>{user?.name ?? "My Profile"}</Text>
          <Text style={styles.profileHandle}>{user?.handle ?? "@user"}</Text>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{myPosts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>244</Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsBar}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {currentData.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ fontSize: 56 }}>{activeTab === 2 ? "⭐" : "📸"}</Text>
          <Text style={styles.emptyTitle}>{activeTab === 2 ? "No reviews yet" : "No posts yet"}</Text>
          <TouchableOpacity style={styles.createBtn} onPress={() => router.push("/create-post" as any)}>
            <Text style={styles.createBtnText}>Create your first post</Text>
          </TouchableOpacity>
        </View>
      ) : activeTab === 0 ? (
        <FlatList
          data={currentData}
          numColumns={3}
          key="my-posts-grid"
          keyExtractor={(i) => i.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 1, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
          columnWrapperStyle={{ gap: 1 }}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => router.push(`/community/post/${item.id}` as any)} activeOpacity={0.9}>
              {item.media_urls.length > 0 ? (
                <Image source={{ uri: item.media_urls[0] }} style={{ width: IMG_SIZE, height: IMG_SIZE }} contentFit="cover" />
              ) : (
                <View style={{ width: IMG_SIZE, height: IMG_SIZE, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center", padding: 8 }}>
                  <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FF7043", textAlign: "center" }} numberOfLines={3}>{item.caption.slice(0, 60)}</Text>
                </View>
              )}
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={currentData}
          keyExtractor={(i) => i.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.qaCard} onPress={() => router.push(`/community/post/${item.id}` as any)}>
              <Text style={styles.qaText} numberOfLines={3}>{item.caption}</Text>
              <View style={styles.qaFooter}>
                <Text style={styles.qaLikes}>❤️ {item.like_count}</Text>
                <Text style={styles.qaComments}>💬 {item.comment_count}</Text>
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
  profileBar: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#FFFFFF", paddingHorizontal: 16, paddingVertical: 14, marginBottom: 1 },
  avatarCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  profileName: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A" },
  profileHandle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  statsRow: { flexDirection: "row", gap: 16 },
  stat: { alignItems: "center" },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  tabsBar: { flexDirection: "row", backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#F0F0F0" },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center" },
  tabActive: { borderBottomWidth: 2, borderBottomColor: "#FF7043" },
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  tabTextActive: { color: "#FF7043" },
  empty: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  emptyTitle: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#757575" },
  createBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 24, paddingVertical: 12, marginTop: 8 },
  createBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  qaCard: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 14, gap: 8 },
  qaText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", lineHeight: 22 },
  qaFooter: { flexDirection: "row", gap: 14 },
  qaLikes: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  qaComments: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
});
