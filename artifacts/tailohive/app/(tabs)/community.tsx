import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
import { useTheme } from "@/contexts/ThemeContext";
import { MOCK_POSTS } from "@/data/mockData";

const { width } = Dimensions.get("window");
const TABS = ["For You", "Following", "Q&A", "Gallery", "Events"];

const COMMUNITY_EVENTS = [
  { id: "e1", title: "Mumbai Dog Park Meetup", date: "May 10, 2026", loc: "Bandra Bandstand", emoji: "🐾", attendees: 48, color: "#FFF3F0" },
  { id: "e2", title: "Pet Photography Workshop", date: "May 15, 2026", loc: "Juhu Beach", emoji: "📸", attendees: 24, color: "#E0F2F1" },
  { id: "e3", title: "Adoption Drive — Save a Soul", date: "May 22, 2026", loc: "Andheri West", emoji: "🐶", attendees: 130, color: "#F3E5F5" },
];

function PostCard({ post, onLike }: { post: typeof MOCK_POSTS[0]; onLike: (id: string) => void }) {
  const { colors } = useTheme();
  const [liked, setLiked] = useState(post.is_liked);
  const [likes, setLikes] = useState(post.like_count);
  const [saved, setSaved] = useState(post.is_bookmarked ?? false);

  const handleLike = () => {
    setLiked((l) => !l);
    setLikes((c) => c + (liked ? -1 : 1));
    onLike(post.id);
  };

  const handleShare = () => {
    Alert.alert("Share Post", "Share this post via:", [
      { text: "WhatsApp", onPress: () => {} },
      { text: "Copy Link", onPress: () => {} },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const goToProfile = () => {
    router.push(`/user-profile?userId=${post.user_id}&name=${encodeURIComponent(post.user_name)}&handle=${encodeURIComponent(post.user_handle)}&avatar=${encodeURIComponent(post.user_avatar)}` as any);
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return "just now";
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <View style={[styles.postCard, { backgroundColor: colors.card }]}>
      <View style={styles.postHeader}>
        <TouchableOpacity style={styles.postUser} activeOpacity={0.8} onPress={goToProfile}>
          <View style={styles.avatarRing}>
            <Image source={{ uri: post.user_avatar }} style={styles.avatar} contentFit="cover" />
          </View>
          <View>
            <Text style={[styles.userName, { color: colors.text }]}>{post.user_name}</Text>
            <Text style={[styles.userHandle, { color: colors.subtext }]}>{post.user_handle} · {timeAgo(post.created_at)}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => Alert.alert("Options", "", [
          { text: "Report Post", style: "destructive" },
          { text: "Hide Post" },
          { text: "Cancel", style: "cancel" },
        ])}>
          <Ionicons name="ellipsis-horizontal" size={18} color={colors.subtext} />
        </TouchableOpacity>
      </View>

      {post.media_urls.length > 0 && (
        <TouchableOpacity activeOpacity={0.95} onPress={() => router.push(`/community/post/${post.id}` as any)}>
          <View style={styles.mediaBox}>
            <Image source={{ uri: post.media_urls[0] }} style={styles.media} contentFit="cover" />
            {post.pet_name && (
              <View style={styles.petTag}>
                <Text style={styles.petTagText}>🐾 {post.pet_name}</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      )}

      <TouchableOpacity activeOpacity={0.9} onPress={() => router.push(`/community/post/${post.id}` as any)}>
        <View style={styles.captionArea}>
          <Text style={[styles.caption, { color: colors.text }]} numberOfLines={3}>
            {post.caption.split(/\s+/).map((word, i) =>
              word.startsWith("#") ? (
                <Text key={i} style={styles.hashtag}>{word} </Text>
              ) : (
                `${word} `
              )
            )}
          </Text>
        </View>
      </TouchableOpacity>

      <View style={[styles.actions, { borderTopColor: colors.border }]}>
        <TouchableOpacity style={styles.action} onPress={handleLike} activeOpacity={0.7}>
          <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={liked ? "#F44336" : colors.subtext} />
          <Text style={[styles.actionCount, { color: colors.subtext }]}>{likes}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action} activeOpacity={0.7} onPress={() => router.push(`/community/post/${post.id}` as any)}>
          <Ionicons name="chatbubble-outline" size={20} color={colors.subtext} />
          <Text style={[styles.actionCount, { color: colors.subtext }]}>{post.comment_count}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action} activeOpacity={0.7} onPress={handleShare}>
          <Ionicons name="share-outline" size={20} color={colors.subtext} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7} style={{ marginLeft: "auto" }} onPress={() => setSaved((s) => !s)}>
          <Ionicons name={saved ? "bookmark" : "bookmark-outline"} size={20} color={saved ? "#FF7043" : colors.subtext} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function GalleryGrid({ posts }: { posts: typeof MOCK_POSTS }) {
  const mediaPosts = posts.filter((p) => p.media_urls.length > 0);
  const cellSize = (width - 32 - 4) / 3;
  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 2, padding: 16 }}>
      {mediaPosts.map((p) => (
        <TouchableOpacity key={p.id} onPress={() => router.push(`/community/post/${p.id}` as any)} activeOpacity={0.85}>
          <Image
            source={{ uri: p.media_urls[0] }}
            style={{ width: cellSize, height: cellSize, borderRadius: 4, backgroundColor: "#F5F5F5" }}
            contentFit="cover"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

function QAFeed({ posts }: { posts: typeof MOCK_POSTS }) {
  const { colors } = useTheme();
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <TouchableOpacity
        style={{ backgroundColor: colors.card, margin: 12, borderRadius: 14, padding: 14, borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed" }}
        onPress={() => router.push("/create-post" as any)}
      >
        <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" }}>❓ Ask the community a question...</Text>
      </TouchableOpacity>
      {posts.slice(0, 4).map((p) => (
        <View key={p.id} style={[styles.postCard, { marginHorizontal: 12, marginBottom: 10, backgroundColor: colors.card }]}>
          <View style={styles.postHeader}>
            <TouchableOpacity
              style={styles.postUser}
              onPress={() => router.push(`/user-profile?userId=${p.user_id}&name=${encodeURIComponent(p.user_name)}&handle=${encodeURIComponent(p.user_handle)}&avatar=${encodeURIComponent(p.user_avatar)}` as any)}
            >
              <View style={styles.avatarRing}>
                <Image source={{ uri: p.user_avatar }} style={styles.avatar} contentFit="cover" />
              </View>
              <View>
                <Text style={[styles.userName, { color: colors.text }]}>{p.user_name}</Text>
                <Text style={[styles.userHandle, { color: colors.subtext }]}>{p.user_handle}</Text>
              </View>
            </TouchableOpacity>
            <View style={{ backgroundColor: "#E3F2FD", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
              <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 11, color: "#1976D2" }}>Q&A</Text>
            </View>
          </View>
          <View style={styles.captionArea}>
            <Text style={[styles.caption, { color: colors.text }]}>{p.caption.slice(0, 120)}...</Text>
          </View>
          <TouchableOpacity
            style={{ marginHorizontal: 12, marginBottom: 12, backgroundColor: colors.cardAlt, borderRadius: 10, paddingVertical: 10, alignItems: "center" }}
            onPress={() => router.push(`/community/post/${p.id}` as any)}
          >
            <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 13, color: colors.text }}>View {p.comment_count} Answers</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { colors } = useTheme();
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

  const getTabPosts = () => {
    switch (activeTab) {
      case 0: return posts;
      case 1: return posts.filter((_, i) => i % 2 === 0);
      case 2: return posts;
      case 3: return posts.filter((p) => p.media_urls.length > 0);
      default: return posts;
    }
  };

  const FeedHeader = () => (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingVertical: 10 }}>
        {[
          { label: "🎉 Events", route: "/community/events" },
          { label: "📸 Stories", route: "/community/stories" },
          { label: "🏆 Leaderboard", route: "/leaderboard" },
          { label: "🐾 Lost & Found", route: "/lost-found" },
          { label: "🐶 Adoption", route: "/adoption" },
          { label: "❤️ Donate", route: "/donate" },
        ].map((l) => (
          <TouchableOpacity key={l.label} onPress={() => router.push(l.route as any)} style={{ backgroundColor: colors.card, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: colors.border }}>
            <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 12, color: colors.text }}>{l.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity style={[styles.composer, { backgroundColor: colors.card }]} onPress={() => router.push("/create-post" as any)} activeOpacity={0.88}>
        <View style={styles.composerAvatar}>
          {user?.avatar_url ? (
            <Image source={{ uri: user.avatar_url }} style={{ width: "100%", height: "100%", borderRadius: 20 }} contentFit="cover" />
          ) : (
            <View style={[styles.composerAvatar, { backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" }]}>
              <Text style={{ color: "#FFF", fontFamily: "Nunito_700Bold", fontSize: 16 }}>{user?.name?.[0] ?? "U"}</Text>
            </View>
          )}
        </View>
        <Text style={[styles.composerPlaceholder, { color: colors.subtext }]}>What's your pet up to?</Text>
        <View style={styles.composerActions}>
          <Ionicons name="image-outline" size={20} color="#FF7043" />
          <Ionicons name="videocam-outline" size={20} color="#FF7043" />
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderTabContent = () => {
    if (activeTab === 2) return <QAFeed posts={getTabPosts()} />;
    if (activeTab === 3) return <GalleryGrid posts={getTabPosts()} />;
    if (activeTab === 4) {
      return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12 }}>
          <TouchableOpacity
            style={{ backgroundColor: "#FF7043", borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}
            onPress={() => router.push("/community/events" as any)}
          >
            <View>
              <Text style={{ fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FFFFFF" }}>Browse All Events</Text>
              <Text style={{ fontFamily: "Nunito_400Regular", fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 2 }}>Discover pet events near you</Text>
            </View>
            <Text style={{ fontSize: 32 }}>🎉</Text>
          </TouchableOpacity>
          {COMMUNITY_EVENTS.map((ev) => (
            <TouchableOpacity key={ev.id} style={{ backgroundColor: ev.color, borderRadius: 16, padding: 16, gap: 6 }}
              onPress={() => router.push("/community/events" as any)} activeOpacity={0.85}>
              <Text style={{ fontFamily: "Fraunces_700Bold", fontSize: 16, color: "#1A1A1A" }}>{ev.emoji} {ev.title}</Text>
              <Text style={{ fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" }}>📅 {ev.date} · 📍 {ev.loc}</Text>
              <Text style={{ fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" }}>{ev.attendees} attending</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      );
    }

    return (
      <FlatList
        data={getTabPosts()}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingBottom: bottomPad, paddingTop: 8 }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF7043" />}
        ListHeaderComponent={FeedHeader}
        renderItem={({ item }) => <PostCard post={item} onLike={handleLike} />}
      />
    );
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.header }]}>
        <Text style={[styles.title, { color: colors.text }]}>PawCommunity</Text>
        <TouchableOpacity onPress={() => router.push("/search" as any)}>
          <Ionicons name="search-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={[styles.stats, { backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <View style={styles.onlineDot} />
        <Text style={[styles.statsText, { color: colors.subtext }]}>48K Members · 1.2K Posts Today · 96 Online</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
        style={[styles.tabsScroll, { backgroundColor: colors.header }]}
      >
        {TABS.map((tab, i) => (
          <TouchableOpacity key={tab} style={styles.tab} onPress={() => setActiveTab(i)} activeOpacity={0.8}>
            <Text style={[styles.tabText, { color: colors.subtext }, activeTab === i && styles.tabTextActive]}>{tab}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {renderTabContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingBottom: 10 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 24 },
  stats: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 8, gap: 6, borderBottomWidth: 1 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#4CAF50" },
  statsText: { fontFamily: "Nunito_400Regular", fontSize: 12 },
  tabsScroll: {},
  tabs: { paddingHorizontal: 8, gap: 4 },
  tab: { paddingHorizontal: 12, paddingVertical: 10, alignItems: "center", position: "relative" },
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  tabTextActive: { color: "#FF7043" },
  tabIndicator: { position: "absolute", bottom: 0, left: 12, right: 12, height: 2.5, backgroundColor: "#FF7043", borderRadius: 2 },
  composer: { flexDirection: "row", alignItems: "center", marginHorizontal: 12, marginBottom: 10, borderRadius: 16, padding: 12, gap: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  composerAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#F5F5F5" },
  composerPlaceholder: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14 },
  composerActions: { flexDirection: "row", gap: 10 },
  postCard: { marginBottom: 10, borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2, marginHorizontal: 12 },
  postHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12 },
  postUser: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatarRing: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: "#FF7043", overflow: "hidden" },
  avatar: { width: "100%", height: "100%" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  userHandle: { fontFamily: "Nunito_400Regular", fontSize: 12, marginTop: 1 },
  mediaBox: { width: "100%", height: 250, position: "relative" },
  media: { width: "100%", height: "100%" },
  petTag: { position: "absolute", bottom: 10, right: 10, backgroundColor: "rgba(255,255,255,0.9)", borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  petTagText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#1A1A1A" },
  captionArea: { paddingHorizontal: 12, paddingTop: 10, paddingBottom: 6 },
  caption: { fontFamily: "Nunito_400Regular", fontSize: 14, lineHeight: 20 },
  hashtag: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  actions: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingVertical: 10, borderTopWidth: 1, gap: 16 },
  action: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionCount: { fontFamily: "Nunito_600SemiBold", fontSize: 13 },
});
