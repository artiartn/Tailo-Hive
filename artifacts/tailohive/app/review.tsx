import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PRODUCTS } from "@/data/mockData";

const PRODUCT = MOCK_PRODUCTS[0];

const ASPECTS = ["Quality", "Value for Money", "Packaging", "Delivery"];

export default function ReviewScreen() {
  const insets = useSafeAreaInsets();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState("");
  const [aspects, setAspects] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  if (submitted) {
    return (
      <View style={styles.successPage}>
        <View style={styles.successCircle}>
          <Text style={{ fontSize: 60 }}>⭐</Text>
        </View>
        <Text style={styles.successTitle}>Thank you!</Text>
        <Text style={styles.successSub}>Your review helps other pet parents make better choices.</Text>
        <TouchableOpacity style={styles.doneBtn} onPress={() => router.back()}>
          <Text style={styles.doneBtnText}>Done</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Write a Review</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 }}>
        {/* Product */}
        <View style={styles.productCard}>
          <Image source={{ uri: PRODUCT.images[0] }} style={styles.productImg} contentFit="cover" />
          <View style={{ flex: 1 }}>
            <Text style={styles.productBrand}>{PRODUCT.brand}</Text>
            <Text style={styles.productName} numberOfLines={2}>{PRODUCT.name}</Text>
          </View>
        </View>

        {/* Star rating */}
        <View style={styles.ratingCard}>
          <Text style={styles.ratingQuestion}>How would you rate this product?</Text>
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.8}>
                <Ionicons
                  name={(hoverRating || rating) >= star ? "star" : "star-outline"}
                  size={42}
                  color="#FFC107"
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingLabel}>
            {rating === 0 ? "Tap to rate" : ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
          </Text>
        </View>

        {/* Aspect ratings */}
        <View style={styles.aspectCard}>
          <Text style={styles.aspectTitle}>Rate by aspect</Text>
          {ASPECTS.map((a) => (
            <View key={a} style={styles.aspectRow}>
              <Text style={styles.aspectLabel}>{a}</Text>
              <View style={styles.aspectStars}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <TouchableOpacity key={s} onPress={() => setAspects((prev) => ({ ...prev, [a]: s }))}>
                    <Ionicons name={(aspects[a] ?? 0) >= s ? "star" : "star-outline"} size={22} color="#FFC107" />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Review text */}
        <View style={styles.textCard}>
          <Text style={styles.textLabel}>Write your review</Text>
          <TextInput
            style={styles.textInput}
            value={review}
            onChangeText={setReview}
            placeholder="Share your experience with this product..."
            placeholderTextColor="#BDBDBD"
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{review.length}/500</Text>
        </View>

        {/* Photo upload */}
        <TouchableOpacity style={styles.photoCard}>
          <Ionicons name="camera-outline" size={28} color="#757575" />
          <Text style={styles.photoText}>Add Photos (optional)</Text>
          <Text style={styles.photoSub}>Up to 5 photos</Text>
        </TouchableOpacity>

        {/* Submit */}
        <TouchableOpacity
          style={[styles.submitBtn, rating === 0 && { opacity: 0.5 }]}
          disabled={rating === 0}
          onPress={() => setSubmitted(true)}
        >
          <Text style={styles.submitBtnText}>Submit Review</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  productCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 12, flexDirection: "row", gap: 12, alignItems: "center" },
  productImg: { width: 64, height: 64, borderRadius: 12, backgroundColor: "#F5F5F5" },
  productBrand: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", textTransform: "uppercase" },
  productName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", lineHeight: 20 },
  ratingCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, alignItems: "center", gap: 10 },
  ratingQuestion: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#1A1A1A" },
  starsRow: { flexDirection: "row", gap: 8 },
  ratingLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#FFC107" },
  aspectCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  aspectTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", marginBottom: 10 },
  aspectRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  aspectLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  aspectStars: { flexDirection: "row", gap: 4 },
  textCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 8 },
  textLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  textInput: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, padding: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", minHeight: 120 },
  charCount: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD", textAlign: "right" },
  photoCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 20, alignItems: "center", gap: 6, borderStyle: "dashed", borderWidth: 1.5, borderColor: "#BDBDBD" },
  photoText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  photoSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#BDBDBD" },
  submitBtn: { backgroundColor: "#FF7043", borderRadius: 16, paddingVertical: 16, alignItems: "center" },
  submitBtnText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  successPage: { flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", padding: 24, gap: 10 },
  successCircle: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#FFFDE7", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  successTitle: { fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#1A1A1A" },
  successSub: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#757575", textAlign: "center" },
  doneBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 40, paddingVertical: 14, marginTop: 20 },
  doneBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
