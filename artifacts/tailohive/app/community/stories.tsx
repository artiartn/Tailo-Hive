import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Platform, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

const STORIES = [
  { id: "s1", user: "Priya Singh", handle: "@priyapets", avatar: "https://picsum.photos/seed/story1av/80/80", image: "https://picsum.photos/seed/story1/400/700", caption: "Morning walks with Bruno are the best therapy! 🐾", time: "2 hours ago", likes: 312, reactions: "❤️😍🔥" },
  { id: "s2", user: "Amit Kumar", handle: "@amitdog", avatar: "https://picsum.photos/seed/story2av/80/80", image: "https://picsum.photos/seed/story2/400/700", caption: "Max learned a new trick today! Proud dad moment 🏆", time: "4 hours ago", likes: 245, reactions: "😂👏🥰" },
  { id: "s3", user: "Sneha Rao", handle: "@snehacats", avatar: "https://picsum.photos/seed/story3av/80/80", image: "https://picsum.photos/seed/story3/400/700", caption: "Whiskers discovered the Christmas tree early this year 😸", time: "6 hours ago", likes: 189, reactions: "😂❤️🐱" },
];

export default function StoriesScreen() {
  const insets = useSafeAreaInsets();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const progress = useRef(new Animated.Value(0)).current;
  const STORY_DURATION = 5000;

  useEffect(() => {
    progress.setValue(0);
    const anim = Animated.timing(progress, {
      toValue: 1,
      duration: STORY_DURATION,
      useNativeDriver: false,
    });
    anim.start(({ finished }) => {
      if (finished) goNext();
    });
    return () => anim.stop();
  }, [currentIdx]);

  const goNext = () => {
    if (currentIdx < STORIES.length - 1) setCurrentIdx((i) => i + 1);
    else router.back();
  };

  const goPrev = () => {
    if (currentIdx > 0) setCurrentIdx((i) => i - 1);
  };

  const story = STORIES[currentIdx];

  return (
    <View style={styles.container}>
      {/* Full-screen image */}
      <Image source={{ uri: story.image }} style={styles.storyImage} contentFit="cover" />

      {/* Gradient overlay */}
      <View style={styles.topGradient} />
      <View style={styles.bottomGradient} />

      {/* Progress bars */}
      <View style={[styles.progressRow, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0) + 8 }]}>
        {STORIES.map((_, i) => (
          <View key={i} style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: i < currentIdx ? "100%" : i === currentIdx
                    ? progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] })
                    : "0%",
                },
              ]}
            />
          </View>
        ))}
      </View>

      {/* Header */}
      <View style={[styles.storyHeader, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 0) + 28 }]}>
        <Image source={{ uri: story.avatar }} style={styles.avatar} contentFit="cover" />
        <View style={{ flex: 1 }}>
          <Text style={styles.userName}>{story.user}</Text>
          <Text style={styles.storyTime}>{story.time}</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Tap zones */}
      <View style={styles.tapZones}>
        <TouchableWithoutFeedback onPress={goPrev}>
          <View style={styles.tapLeft} />
        </TouchableWithoutFeedback>
        <TouchableWithoutFeedback onPress={goNext}>
          <View style={styles.tapRight} />
        </TouchableWithoutFeedback>
      </View>

      {/* Caption & actions */}
      <View style={[styles.bottom, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 0) + 16 }]}>
        <Text style={styles.caption}>{story.caption}</Text>
        <Text style={styles.reactions}>{story.reactions}</Text>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => setLiked((prev) => { const next = new Set(prev); if (next.has(story.id)) next.delete(story.id); else next.add(story.id); return next; })}>
            <Ionicons name={liked.has(story.id) ? "heart" : "heart-outline"} size={28} color={liked.has(story.id) ? "#F44336" : "#FFFFFF"} />
            <Text style={styles.actionCount}>{story.likes + (liked.has(story.id) ? 1 : 0)}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={26} color="#FFFFFF" />
            <Text style={styles.actionCount}>Reply</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="share-outline" size={26} color="#FFFFFF" />
            <Text style={styles.actionCount}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000000" },
  storyImage: { position: "absolute", width: "100%", height: "100%" },
  topGradient: { position: "absolute", top: 0, left: 0, right: 0, height: 200, backgroundColor: "rgba(0,0,0,0.5)" },
  bottomGradient: { position: "absolute", bottom: 0, left: 0, right: 0, height: 250, backgroundColor: "rgba(0,0,0,0.6)" },
  progressRow: { position: "absolute", top: 0, left: 0, right: 0, flexDirection: "row", paddingHorizontal: 10, gap: 4, zIndex: 10 },
  progressTrack: { flex: 1, height: 3, backgroundColor: "rgba(255,255,255,0.4)", borderRadius: 2, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#FFFFFF" },
  storyHeader: { position: "absolute", top: 0, left: 0, right: 0, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, gap: 10, zIndex: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 2, borderColor: "#FF7043" },
  userName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  storyTime: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "rgba(255,255,255,0.75)" },
  tapZones: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, flexDirection: "row" },
  tapLeft: { flex: 1 },
  tapRight: { flex: 1 },
  bottom: { position: "absolute", bottom: 0, left: 0, right: 0, paddingHorizontal: 16, gap: 10 },
  caption: { fontFamily: "Nunito_600SemiBold", fontSize: 15, color: "#FFFFFF", lineHeight: 22 },
  reactions: { fontFamily: "Nunito_400Regular", fontSize: 20 },
  actions: { flexDirection: "row", gap: 24 },
  actionBtn: { alignItems: "center", gap: 4 },
  actionCount: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
});
