import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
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

const POST_TYPES = [
  { id: "photo", label: "Photo", icon: "image-outline" },
  { id: "question", label: "Question", icon: "help-circle-outline" },
  { id: "tip", label: "Tip", icon: "bulb-outline" },
  { id: "meme", label: "Meme", icon: "happy-outline" },
];

export default function CreatePostScreen() {
  const insets = useSafeAreaInsets();
  const [caption, setCaption] = useState("");
  const [postType, setPostType] = useState("photo");
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    if (!caption.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === "web" ? 67 : 12) }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>New Post</Text>
        <TouchableOpacity
          style={[styles.postBtn, (!caption.trim() || loading) && styles.postBtnDisabled]}
          onPress={handlePost}
          disabled={!caption.trim() || loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Text style={styles.postBtnText}>Post</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        {/* Type */}
        <View style={styles.typeRow}>
          {POST_TYPES.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={[styles.typeBtn, postType === t.id && styles.typeBtnActive]}
              onPress={() => setPostType(t.id)}
              activeOpacity={0.8}
            >
              <Ionicons name={t.icon as any} size={18} color={postType === t.id ? "#FF7043" : "#757575"} />
              <Text style={[styles.typeLabel, postType === t.id && styles.typeLabelActive]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Media placeholder */}
        <TouchableOpacity style={styles.mediaBox} activeOpacity={0.85}>
          <Ionicons name="add-circle-outline" size={40} color="#FF7043" />
          <Text style={styles.mediaLabel}>Add Photos / Videos</Text>
          <Text style={styles.mediaSubtitle}>Tap to upload from gallery</Text>
        </TouchableOpacity>

        {/* Caption */}
        <View style={styles.captionBox}>
          <TextInput
            style={styles.captionInput}
            value={caption}
            onChangeText={setCaption}
            placeholder="Write a caption, add hashtags... #PetLife"
            placeholderTextColor="#BDBDBD"
            multiline
            maxLength={500}
          />
          <Text style={styles.charCount}>{caption.length}/500</Text>
        </View>

        {/* Tag Pet */}
        <TouchableOpacity style={styles.optionRow} activeOpacity={0.8}>
          <Ionicons name="paw-outline" size={20} color="#FF7043" />
          <Text style={styles.optionText}>Tag your pet</Text>
          <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
        </TouchableOpacity>

        {/* Add Location */}
        <TouchableOpacity style={styles.optionRow} activeOpacity={0.8}>
          <Ionicons name="location-outline" size={20} color="#FF7043" />
          <Text style={styles.optionText}>Add location</Text>
          <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  postBtn: { backgroundColor: "#FF7043", borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8 },
  postBtnDisabled: { opacity: 0.5 },
  postBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  body: { padding: 16, gap: 16 },
  typeRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  typeBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#F5F5F5",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  typeBtnActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  typeLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  typeLabelActive: { color: "#FF7043" },
  mediaBox: {
    height: 180,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#FF7043",
    borderStyle: "dashed",
    backgroundColor: "#FFF3F0",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  mediaLabel: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  mediaSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  captionBox: {
    backgroundColor: "#F5F5F5",
    borderRadius: 16,
    padding: 14,
    minHeight: 100,
  },
  captionInput: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "#1A1A1A",
    lineHeight: 22,
    minHeight: 80,
    textAlignVertical: "top",
  },
  charCount: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", textAlign: "right", marginTop: 8 },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },
  optionText: { flex: 1, fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
});
