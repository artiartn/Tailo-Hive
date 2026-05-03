import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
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
import { useTheme } from "@/contexts/ThemeContext";

type Comment = {
  id: string;
  user_name: string;
  user_avatar: string;
  body: string;
  like_count: number;
  liked: boolean;
  created_at: string;
};

const INITIAL_COMMENTS: Comment[] = [
  { id: "c1", user_name: "Anita K.", user_avatar: "https://picsum.photos/seed/u5/80/80", body: "So adorable! 😍 What breed?", like_count: 5, liked: false, created_at: "2h ago" },
  { id: "c2", user_name: "Vikram R.", user_avatar: "https://picsum.photos/seed/u6/80/80", body: "Goals! My dog would never sit still for a photo 😂", like_count: 12, liked: false, created_at: "3h ago" },
  { id: "c3", user_name: "Meera P.", user_avatar: "https://picsum.photos/seed/u7/80/80", body: "The fluffiness!! I'm melting 🐾", like_count: 8, liked: false, created_at: "5h ago" },
];

export default function PostDetailScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { colors } = useTheme();
  const post = MOCK_POSTS.find((p) => p.id === postId) ?? MOCK_POSTS[0];
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
  const [liked, setLiked] = useState(post.is_liked);
  const [likes, setLikes] = useState(post.like_count);
  const [saved, setSaved] = useState(post.is_bookmarked ?? false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const handleSendComment = () => {
    if (!comment.trim()) return;
    const newComment: Comment = {
      id: `c${Date.now()}`,
      user_name: user?.name ?? "You",
      user_avatar: user?.avatar_url ?? "https://picsum.photos/seed/me/80/80",
      body: comment.trim(),
      like_count: 0,
      liked: false,
      created_at: "just now",
    };
    setComments((prev) => [newComment, ...prev]);
    setComment("");
  };

  const handleCommentLike = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === commentId
          ? { ...c, liked: !c.liked, like_count: c.like_count + (c.liked ? -1 : 1) }
          : c
      )
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={insets.bottom}
    >
      <View style={[styles.header, { paddingTop: topPad + 12, backgroundColor: colors.header, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>Post</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={comments}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Author */}
            <TouchableOpacity
              style={styles.postHeader}
              activeOpacity={0.8}
              onPress={() => router.push(`/user-profile?userId=${post.user_id}&name=${encodeURIComponent(post.user_name)}&handle=${encodeURIComponent(post.user_handle)}&avatar=${encodeURIComponent(post.user_avatar)}` as any)}
            >
              <View style={styles.avatarRing}>
                <Image source={{ uri: post.user_avatar }} style={styles.avatar} contentFit="cover" />
              </View>
              <View>
                <Text style={[styles.userName, { color: colors.text }]}>{post.user_name}</Text>
                <Text style={[styles.userHandle, { color: colors.subtext }]}>{post.user_handle}</Text>
              </View>
            </TouchableOpacity>

            {post.media_urls.length > 0 && (
              <Image source={{ uri: post.media_urls[0] }} style={styles.media} contentFit="cover" />
            )}

            <View style={styles.captionArea}>
              <Text style={[styles.caption, { color: colors.text }]}>
                {post.caption.split(/\s+/).map((w, i) =>
                  w.startsWith("#") ? <Text key={i} style={styles.hashtag}>{w} </Text> : `${w} `
                )}
              </Text>
            </View>

            <View style={[styles.actions, { borderTopColor: colors.border, borderBottomColor: colors.border }]}>
              <TouchableOpacity style={styles.action} onPress={() => { setLiked(!liked); setLikes((l) => l + (liked ? -1 : 1)); }}>
                <Ionicons name={liked ? "heart" : "heart-outline"} size={22} color={liked ? "#F44336" : colors.subtext} />
                <Text style={[styles.actionCount, { color: colors.subtext }]}>{likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Ionicons name="chatbubble-outline" size={20} color={colors.subtext} />
                <Text style={[styles.actionCount, { color: colors.subtext }]}>{comments.length}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action}>
                <Ionicons name="share-outline" size={20} color={colors.subtext} />
              </TouchableOpacity>
              <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => setSaved((s) => !s)}>
                <Ionicons name={saved ? "bookmark" : "bookmark-outline"} size={20} color={saved ? "#FF7043" : colors.subtext} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.commentsLabel, { color: colors.text, borderBottomColor: colors.border }]}>{comments.length} Comments</Text>
          </>
        }
        renderItem={({ item }) => (
          <View style={[styles.commentRow, { backgroundColor: colors.bg }]}>
            <View style={styles.commentAvatar}>
              <Image source={{ uri: item.user_avatar }} style={{ width: "100%", height: "100%", borderRadius: 18 }} contentFit="cover" />
            </View>
            <View style={[styles.commentBubble, { backgroundColor: colors.card }]}>
              <Text style={[styles.commentUser, { color: colors.text }]}>{item.user_name}</Text>
              <Text style={[styles.commentBody, { color: colors.text }]}>{item.body}</Text>
              <View style={styles.commentMeta}>
                <Text style={[styles.commentTime, { color: colors.subtext }]}>{item.created_at}</Text>
                <TouchableOpacity style={styles.commentLike} onPress={() => handleCommentLike(item.id)}>
                  <Ionicons name={item.liked ? "heart" : "heart-outline"} size={13} color={item.liked ? "#F44336" : colors.subtext} />
                  <Text style={[styles.commentLikeCount, { color: colors.subtext }]}>{item.like_count}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: insets.bottom + 80 }}
      />

      <View style={[styles.inputBar, { paddingBottom: insets.bottom > 0 ? insets.bottom : (Platform.OS === "web" ? 16 : 10), backgroundColor: colors.header, borderTopColor: colors.border }]}>
        <View style={[styles.commentInput, { backgroundColor: colors.input }]}>
          <TextInput
            style={[styles.inputField, { color: colors.text }]}
            value={comment}
            onChangeText={setComment}
            placeholder="Add a comment..."
            placeholderTextColor={colors.subtext}
            onSubmitEditing={handleSendComment}
            returnKeyType="send"
          />
        </View>
        <TouchableOpacity
          style={[styles.sendBtn, !comment.trim() && { opacity: 0.4 }]}
          disabled={!comment.trim()}
          onPress={handleSendComment}
        >
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, flex: 1 },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10, padding: 14 },
  avatarRing: { width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: "#FF7043", overflow: "hidden" },
  avatar: { width: "100%", height: "100%" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 14 },
  userHandle: { fontFamily: "Nunito_400Regular", fontSize: 12 },
  media: { width: "100%", height: 300 },
  captionArea: { padding: 14 },
  caption: { fontFamily: "Nunito_400Regular", fontSize: 14, lineHeight: 22 },
  hashtag: { color: "#FF7043", fontFamily: "Nunito_700Bold" },
  actions: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 10, borderTopWidth: 1, borderBottomWidth: 1, gap: 16 },
  action: { flexDirection: "row", alignItems: "center", gap: 5 },
  actionCount: { fontFamily: "Nunito_600SemiBold", fontSize: 13 },
  commentsLabel: { fontFamily: "Nunito_700Bold", fontSize: 15, paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1 },
  commentRow: { flexDirection: "row", gap: 10, paddingHorizontal: 14, paddingVertical: 10 },
  commentAvatar: { width: 36, height: 36, borderRadius: 18, overflow: "hidden", backgroundColor: "#F5F5F5" },
  commentBubble: { flex: 1, borderRadius: 14, padding: 10 },
  commentUser: { fontFamily: "Nunito_700Bold", fontSize: 13 },
  commentBody: { fontFamily: "Nunito_400Regular", fontSize: 13, marginTop: 2, lineHeight: 18 },
  commentMeta: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 6 },
  commentTime: { fontFamily: "Nunito_400Regular", fontSize: 11 },
  commentLike: { flexDirection: "row", alignItems: "center", gap: 4 },
  commentLikeCount: { fontFamily: "Nunito_400Regular", fontSize: 11 },
  inputBar: { flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: 14, paddingTop: 10, borderTopWidth: 1 },
  commentInput: { flex: 1, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10 },
  inputField: { fontFamily: "Nunito_400Regular", fontSize: 14, maxHeight: 80 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
});
