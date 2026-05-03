import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_POSTS } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";

const MOCK_COMMENTS = [
  { id: "c1", user_name: "Anita K.", user_avatar: "https://picsum.photos/seed/u5/80/80", body: "So adorable! 😍 What breed?", like_count: 5, created_at: "2h ago" },
  { id: "c2", user_name: "Vikram R.", user_avatar: "https://picsum.photos/seed/u6/80/80", body: "Goals! My dog would never sit still for a photo 😂", like_count: 12, created_at: "3h ago" },
  { id: "c3", user_name: "Meera P.", user_avatar: "https://picsum.photos/seed/u7/80/80", body: "The fluffiness!! I'm melting 🐾", like_count: 8, created_at: "5h ago" },
];

export default function PostDetailScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const post = MOCK_POSTS.find((p) => p.id === postId) ?? MOCK_POSTS[0];
  const [comment, setComment] = useState("");
  const [liked, setLiked] = useState(post.is_liked);
  const [likes, setLikes] = useState(post.like_count);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={insets.bottom}
    >
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Post</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={22} color="#263238" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={MOCK_COMMENTS}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Author */}
            <View style={styles.postHeader}>
              <View style={styles.avatarRing}>
                <Image source={{ uri: post.user_avatar }} style={styles.avatar} contentFit="cover" />
              </View>
              <View>
                <Text style={styles.userName}>{post.user_name}</Text>
                <Text style={styles.userHandle}>{post.user_handle}</Text>
              </View>
            </View>
            {/* Image */}
            {post.media_urls.length > 0 && (
              <Image source={{ uri: post.media_urls[0] }} style={styles.media} contentFit="cover" />
            )}
            {/* Caption */}
            <View style={styles.captionArea}>
              <Text style={styles.caption}>
                {post.caption.split(/\s+/).map((w, i) =>
                  w.startsWith("#") ? <Text key={i} style={styles.hashtag}>{w} </Text> : `${w} `
                )}
              </Text>
            </View>
            {/* Actions */}
            <View style={styles.actions}>
              <TouchableOpacity style={styles.action} onPress={() => { setLiked(!liked); setLikes(l => l + (liked ? -1 : 1)); }}>
                <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={liked ? "#F44336" : "#757575"} />
                <Text style={styles.actionCount}>{likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Ionicons name="chatbubble-outline" size={20} color="#757575" />
                <Text style={styles.actionCount}>{post.comment_count}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Ionicons name="share-outline" size={20} color="#757575" />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: "auto" }}>
                <Ionicons name={post.is_bookmarked ? "bookmark" : "bookmark-outline"} size={20} color={post.is_bookmarked ? "#FF7043" : "#757575"} />
              </TouchableOpacity>
            </View>
            <Text style={styles.commentsLabel}>{post.comment_count} Comments</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.commentRow}>
            <View style={styles.commentAvatar}>
              <Image source={{ uri: item.user_avatar }} style={{ width: "100%", height: "100%", borderRadius: 18 }} contentFit="cover" />
            </View>
            <View style={styles.commentBubble}>
              <Text style={styles.commentUser}>{item.user_name}</Text>
              <Text style={styles.commentBody}>{item.body}</Text>
              <View style={styles.commentMeta}>
                <Text style={styles.commentTime}>{item.created_at}</Text>
                <TouchableOpacity style={styles.commentLike}>
                  <Ionicons name="heart-outline" size={12} color="#757575" />
                  <Text style={styles.commentLikeCount}>{item.like_count}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
      />

      {/* Comment input */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom > 0 ? insets.bottom : (Platform.OS === "web" ? 16 : 10) }]}>
        <View style={styles.commentInput}>
          <TextInput
            style={styles.inputField}
            value={comment}
            onChangeText={setComment}
            placeholder="Add a comment..."
            placeholderTextColor="#BDBDBD"
          />
        </View>
        <TouchableOpacity
          style={[styles.sendBtn, !comment.trim() && { opacity: 0.5 }]}
          disabled={!comment.trim()}
          onPress={() => setComment("")}
        >
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: "#EEEEEE", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", flex: 1 },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  avatarRing: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: "#FF7043", overflow: "hidden" },
  avatar: { width: "100%", height: "100%" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  userHandle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  media: { width: "100%", height: 300 },
  captionArea: { padding: 14 },
  caption: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", lineHeight: 22 },
  hashtag: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  actions: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#EEEEEE", gap: 16 },
  action: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionCount: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  commentsLabel: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", paddingHorizontal: 14, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  commentRow: { flexDirection: "row", gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  commentAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#F5F5F5", overflow: "hidden" },
  commentBubble: { flex: 1, backgroundColor: "#F5F5F5", borderRadius: 14, padding: 10 },
  commentUser: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  commentBody: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#1A1A1A", marginTop: 2, lineHeight: 18 },
  commentMeta: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 6 },
  commentTime: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD" },
  commentLike: { flexDirection: "row", alignItems: "center", gap: 4 },
  commentLikeCount: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  inputBar: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingTop: 10, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  commentInput: { flex: 1, backgroundColor: "#F5F5F5", borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 },
  inputField: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", maxHeight: 80 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
});
