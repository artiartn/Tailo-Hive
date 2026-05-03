import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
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
import { MOCK_PETS } from "@/data/mockData";

const POST_TYPES = [
  { id: "photo", label: "Photo", icon: "image-outline" },
  { id: "question", label: "Question", icon: "help-circle-outline" },
  { id: "tip", label: "Tip", icon: "bulb-outline" },
  { id: "meme", label: "Meme", icon: "happy-outline" },
];

const SAMPLE_IMAGES = [
  "https://picsum.photos/seed/pet100/600/600",
  "https://picsum.photos/seed/pet101/600/600",
  "https://picsum.photos/seed/pet102/600/600",
  "https://picsum.photos/seed/pet103/600/600",
  "https://picsum.photos/seed/pet104/600/600",
  "https://picsum.photos/seed/pet105/600/600",
];

export default function CreatePostScreen() {
  const insets = useSafeAreaInsets();
  const [caption, setCaption] = useState("");
  const [postType, setPostType] = useState("photo");
  const [loading, setLoading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [taggedPet, setTaggedPet] = useState<string | null>(null);
  const [location, setLocation] = useState<string>("");
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [locationDraft, setLocationDraft] = useState("");

  const handlePickMedia = () => {
    Alert.alert("Add Photo / Video", "Choose from:", [
      {
        text: "📷 Camera",
        onPress: () => {
          const img = SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)];
          setSelectedImages((prev) => [...prev, img]);
        },
      },
      {
        text: "🖼️ Gallery",
        onPress: () => {
          const count = Math.ceil(Math.random() * 2);
          const imgs = Array.from({ length: count }, (_, i) =>
            SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)]
          );
          setSelectedImages((prev) => [...prev, ...imgs].slice(0, 6));
        },
      },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const handleTagPet = () => {
    Alert.alert(
      "Tag Your Pet",
      "Choose a pet to tag:",
      [
        ...MOCK_PETS.map((pet) => ({
          text: `${pet.species === "dog" ? "🐶" : "🐱"} ${pet.name}`,
          onPress: () => setTaggedPet(pet.name),
        })),
        { text: "Cancel", style: "cancel" },
      ]
    );
  };

  const handleAddLocation = () => {
    setShowLocationInput(true);
    setLocationDraft(location);
  };

  const handlePost = async () => {
    if (!caption.trim() && selectedImages.length === 0) {
      Alert.alert("Add content", "Please add a caption or photo before posting.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    Alert.alert(
      "Post Shared! 🎉",
      "Your post is now live in the community feed.",
      [{ text: "View Feed", onPress: () => { router.replace("/(tabs)/community" as any); } }]
    );
  };

  const canPost = caption.trim().length > 0 || selectedImages.length > 0;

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
          style={[styles.postBtn, (!canPost || loading) && styles.postBtnDisabled]}
          onPress={handlePost}
          disabled={!canPost || loading}
        >
          {loading ? <ActivityIndicator color="#FFFFFF" size="small" /> : <Text style={styles.postBtnText}>Share</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.body} keyboardShouldPersistTaps="handled">
        {/* Type selector */}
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

        {/* Media area */}
        {selectedImages.length === 0 ? (
          <TouchableOpacity style={styles.mediaBox} activeOpacity={0.85} onPress={handlePickMedia}>
            <Ionicons name="add-circle-outline" size={44} color="#FF7043" />
            <Text style={styles.mediaLabel}>Add Photos / Videos</Text>
            <Text style={styles.mediaSubtitle}>Tap to upload from gallery</Text>
          </TouchableOpacity>
        ) : (
          <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.imagesRow}>
              {selectedImages.map((uri, idx) => (
                <View key={idx} style={styles.imageThumb}>
                  <Image source={{ uri }} style={{ width: "100%", height: "100%" }} contentFit="cover" />
                  <TouchableOpacity
                    style={styles.removeImageBtn}
                    onPress={() => setSelectedImages((prev) => prev.filter((_, i) => i !== idx))}
                  >
                    <Ionicons name="close-circle" size={22} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ))}
              {selectedImages.length < 6 && (
                <TouchableOpacity style={styles.addMoreBtn} onPress={handlePickMedia}>
                  <Ionicons name="add" size={28} color="#FF7043" />
                  <Text style={styles.addMoreText}>Add more</Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </View>
        )}

        {/* Caption */}
        <View style={styles.captionBox}>
          <TextInput
            style={styles.captionInput}
            value={caption}
            onChangeText={setCaption}
            placeholder="Write a caption, add hashtags... #PetLife 🐾"
            placeholderTextColor="#BDBDBD"
            multiline
            maxLength={500}
          />
          <Text style={styles.charCount}>{caption.length}/500</Text>
        </View>

        {/* Tag Pet */}
        <TouchableOpacity style={styles.optionRow} activeOpacity={0.8} onPress={handleTagPet}>
          <Ionicons name="paw-outline" size={20} color="#FF7043" />
          <Text style={styles.optionText}>{taggedPet ? `Tagged: ${taggedPet}` : "Tag your pet"}</Text>
          {taggedPet ? (
            <TouchableOpacity onPress={() => setTaggedPet(null)}>
              <Ionicons name="close-circle-outline" size={18} color="#BDBDBD" />
            </TouchableOpacity>
          ) : (
            <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
          )}
        </TouchableOpacity>

        {/* Location */}
        <TouchableOpacity style={styles.optionRow} activeOpacity={0.8} onPress={handleAddLocation}>
          <Ionicons name="location-outline" size={20} color="#FF7043" />
          <Text style={styles.optionText}>{location || "Add location"}</Text>
          {location ? (
            <TouchableOpacity onPress={() => setLocation("")}>
              <Ionicons name="close-circle-outline" size={18} color="#BDBDBD" />
            </TouchableOpacity>
          ) : (
            <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
          )}
        </TouchableOpacity>

        {showLocationInput && (
          <View style={styles.locationInputBox}>
            <TextInput
              style={styles.locationInput}
              value={locationDraft}
              onChangeText={setLocationDraft}
              placeholder="Enter location name..."
              placeholderTextColor="#BDBDBD"
              autoFocus
            />
            <View style={styles.locationActions}>
              <TouchableOpacity onPress={() => setShowLocationInput(false)} style={styles.locCancelBtn}>
                <Text style={styles.locCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => { setLocation(locationDraft); setShowLocationInput(false); }}
                style={styles.locAddBtn}
              >
                <Text style={styles.locAddText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Audience */}
        <View style={styles.optionRow}>
          <Ionicons name="earth-outline" size={20} color="#FF7043" />
          <Text style={styles.optionText}>Public · Everyone can see this</Text>
          <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  postBtn: { backgroundColor: "#FF7043", borderRadius: 20, paddingHorizontal: 18, paddingVertical: 8 },
  postBtnDisabled: { opacity: 0.5 },
  postBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  body: { padding: 16, gap: 16 },
  typeRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  typeBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, backgroundColor: "#F5F5F5", borderWidth: 1.5, borderColor: "transparent" },
  typeBtnActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  typeLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  typeLabelActive: { color: "#FF7043" },
  mediaBox: { height: 180, borderRadius: 16, borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center", gap: 8 },
  mediaLabel: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FF7043" },
  mediaSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  imagesRow: { gap: 10, paddingBottom: 4 },
  imageThumb: { width: 120, height: 120, borderRadius: 12, overflow: "hidden", backgroundColor: "#F5F5F5" },
  removeImageBtn: { position: "absolute", top: 4, right: 4 },
  addMoreBtn: { width: 120, height: 120, borderRadius: 12, backgroundColor: "#FFF3F0", borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", alignItems: "center", justifyContent: "center", gap: 6 },
  addMoreText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  captionBox: { backgroundColor: "#F5F5F5", borderRadius: 16, padding: 14, minHeight: 100 },
  captionInput: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#1A1A1A", lineHeight: 22, minHeight: 80, textAlignVertical: "top" },
  charCount: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", textAlign: "right", marginTop: 8 },
  optionRow: { flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 14, borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  optionText: { flex: 1, fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  locationInputBox: { backgroundColor: "#F5F5F5", borderRadius: 14, padding: 14, gap: 10 },
  locationInput: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#1A1A1A", paddingVertical: 8 },
  locationActions: { flexDirection: "row", gap: 10, justifyContent: "flex-end" },
  locCancelBtn: { paddingHorizontal: 16, paddingVertical: 8 },
  locCancelText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  locAddBtn: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 20, paddingVertical: 8 },
  locAddText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
