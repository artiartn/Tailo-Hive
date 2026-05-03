import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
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
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "@/contexts/AuthContext";
import { MOCK_POSTS } from "@/data/mockData";

const { width } = Dimensions.get("window");

const TABS = ["For You", "Following", "Q&A", "Gallery", "Events"];

function PostCard({ post, onLike }: { post: typeof MOCK_POSTS[0]; onLike: (id: string) => void }) {
  const [liked, setLiked] = useState(post.is_liked);
  const [likes, setLikes] = useState(post.like_count);

  const handleLike = () => {
    setLiked((l) => !l);
    setLikes((c) => c + (liked ? -1 : 1));
    onLike(post.id);
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <TouchableOpacity style={styles.postUser} activeOpacity={0.8}>
          <View style={styles.avatarRing}>
            <Image source={{ uri: post.user_avatar }} style={styles.avatar} contentFit="cover" />
          </View>
          <View>
            <Text style={styles.userName}>{post.user_name}</Text>
            <Text style={styles.userHandle}>{post.user_handle} · {timeAgo(post.created_at)}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={18} color="#757575" />
        </TouchableOpacity>
      </View>

      {/* Media */}
      {post.media_urls.length > 0 && (
        <View style={styles.mediaBox}>
          <Image
            source={{ uri: post.media_urls[0] }}
            style={styles.media}
            contentFit="cover"
          />
          {post.pet_name && (
            <View style={styles.petTag}>
              <Text style={styles.petTagText}>🐾 {post.pet_name}</Text>
            </View>
          )}
        </View>
      )}

      {/* Caption */}
      <View style={styles.captionArea}>
        <Text style={styles.caption}>
          {post.caption.split(/\s+/).map((word, i) =>
            word.startsWith("#") ? (
              <Text key={i} style={styles.hashtag}>{word} </Text>
            ) : (
              `${word} `
            )
          )}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.action} onPress={handleLike} activeOpacity={0.7}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={22}
            color={liked ? "#F44336" : "#757575"}
          />
          <Text style={styles.actionCount}>{likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <Ionicons name="chatbubble-outline" size={20} color="#757575" />
          <Text style={styles.actionCount}>{post.comment_count}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action} activeOpacity={0.7}>
          <Ionicons name="share-outline" size={20} color="#757575" />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} style={{ marginLeft: "auto" }}>
          <Ionicons
            name={post.is_bookmarked ? "bookmark" : "bookmark-outline"}
            size={20}
            color={post.is_bookmarked ? "#FF7043" : "#757575"}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [refreshing, setRefreshing] = useState(false);

  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = 64 + (Platform.OS === "web" ? 34 : insets.bottom);

  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 800));
    setRefreshing(false);
  };

  const handleLike = (id: string) => {};

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <Text style={styles.title}>PawCommunity</Text>
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color="#263238" />
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.stats}>
        <View style={styles.onlineDot} />
        <Text style={styles.statsText}>48K Members · 1.2K Posts Today · 96 Online</Text>
      </View>

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
        style={styles.tabsScroll}
      >
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={styles.tab}
            onPress={() => setActiveTab(i)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <FlatList
        data={posts}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: bottomPad, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF7043" />
        }
        ListHeaderComponent={
          <>
          {/* Community Quick Links */}
          <View style={{ flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingVertical: 10 }}>
            {[
              { label: "🎉 Events", route: "/community/events" },
              { label: "📸 Stories", route: "/community/stories" },
              { label: "🏆 Leaderboard", route: "/leaderboard" },
              { label: "🐾 Lost & Found", route: "/lost-found" },
              { label: "🐶 Adoption", route: "/adoption" },
            ].map((l) => (
              <TouchableOpacity key={l.label} onPress={() => router.push(l.route as any)} style={{ backgroundColor: "#FFFFFF", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: "#EEEEEE" }}>
                <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238" }}>{l.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* Composer */}
          <TouchableOpacity
            style={styles.composer}
            onPress={() => router.push("/create-post" as any)}
            activeOpacity={0.88}
          >
            <View style={styles.composerAvatar}>
              {user?.avatar_url ? (
                <Image source={{ uri: user.avatar_url }} style={{ width: "100%", height: "100%", borderRadius: 20 }} contentFit="cover" />
              ) : (
                <View style={[styles.composerAvatar, { backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" }]}>
                  <Text style={{ color: "#FFF", fontFamily: "Nunito_700Bold", fontSize: 16 }}>
                    {user?.name?.[0] ?? "U"}
                  </Text>
                </View>
              )}
            </View>
            <Text style={styles.composerPlaceholder}>What's your pet up to?</Text>
            <View style={styles.composerActions}>
              <Ionicons name="image-outline" size={20} color="#FF7043" />
              <Ionicons name="videocam-outline" size={20} color="#FF7043" />
            </View>
          </TouchableOpacity>
          </>
        }
        renderItem={({ item }) => <PostCard post={item} onLike={handleLike} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: "#FFFFFF",
  },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#1A1A1A" },
  stats: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    gap: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#4CAF50" },
  statsText: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  tabsScroll: { backgroundColor: "#FFFFFF" },
  tabs: { paddingHorizontal: 8, gap: 4 },
  tab: { paddingHorizontal: 12, paddingVertical: 10, alignItems: "center", position: "relative" },
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  tabTextActive: { color: "#FF7043" },
  tabIndicator: {
    position: "absolute",
    bottom: 0,
    left: 12,
    right: 12,
    height: 2.5,
    backgroundColor: "#FF7043",
    borderRadius: 2,
  },
  composer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 16,
    padding: 12,
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  composerAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#F5F5F5" },
  composerPlaceholder: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#BDBDBD" },
  composerActions: { flexDirection: "row", gap: 10 },
  postCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
  },
  postUser: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatarRing: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "#FF7043",
    overflow: "hidden",
  },
  avatar: { width: "100%", height: "100%" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  userHandle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 1 },
  mediaBox: { width: "100%", height: 250, position: "relative" },
  media: { width: "100%", height: "100%" },
  petTag: {
    position: "absolute",
    bottom: 10,
    right: 10,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  petTagText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  captionArea: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 6 },
  caption: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", lineHeight: 20 },
  hashtag: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    gap: 16,
  },
  action: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionCount: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
});
