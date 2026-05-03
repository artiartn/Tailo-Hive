import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    bg: "#FFF3F0",
    emoji: "🛍️",
    title: "Shop for Your\nBest Friend",
    subtitle: "Premium pet products delivered to your doorstep. Food, toys, grooming & more.",
  },
  {
    id: "2",
    bg: "#E0F2F1",
    emoji: "🐾",
    title: "Connect with\nPet Lovers",
    subtitle: "Share your pet's journey, join the community, and make lifelong friends.",
  },
  {
    id: "3",
    bg: "#F3E5F5",
    emoji: "🏥",
    title: "Expert Care at\nYour Doorstep",
    subtitle: "Vet consultations, grooming, boarding & dog walking — all at your fingertips.",
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const handleNext = async () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(currentIndex + 1);
    } else {
      await AsyncStorage.setItem("onboarding_seen", "1");
      router.replace("/(auth)/login");
    }
  };

  const handleSkip = async () => {
    await AsyncStorage.setItem("onboarding_seen", "1");
    router.replace("/(auth)/login");
  };

  const isLast = currentIndex === SLIDES.length - 1;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 0) }]}>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          setCurrentIndex(Math.round(e.nativeEvent.contentOffset.x / width));
        }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], { useNativeDriver: false })}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.illustrationBox, { backgroundColor: item.bg }]}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.textArea}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      <View style={[styles.footer, { paddingTop: 20, paddingBottom: insets.bottom > 0 ? 0 : 24 }]}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                i === currentIndex ? styles.dotActive : styles.dotInactive,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
          <Text style={styles.nextText}>{isLast ? "Get Started" : "Next"}</Text>
        </TouchableOpacity>

        {!isLast && (
          <TouchableOpacity onPress={handleSkip} style={styles.skipBtn} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  slide: { flex: 1, alignItems: "center", paddingTop: 60 },
  illustrationBox: {
    width: width - 48,
    height: 260,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 24,
  },
  emoji: { fontSize: 96 },
  textArea: { alignItems: "center", paddingHorizontal: 32, marginTop: 32 },
  title: {
    fontFamily: "Fraunces_700Bold",
    fontSize: 28,
    color: "#1A1A1A",
    textAlign: "center",
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "#757575",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  footer: { alignItems: "center", paddingHorizontal: 24 },
  dots: { flexDirection: "row", gap: 8, marginBottom: 24 },
  dot: { height: 8, borderRadius: 4 },
  dotActive: { width: 24, backgroundColor: "#FF7043" },
  dotInactive: { width: 8, backgroundColor: "#BDBDBD" },
  nextBtn: {
    backgroundColor: "#FF7043",
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 28,
    width: "100%",
    alignItems: "center",
  },
  nextText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  skipBtn: { marginTop: 16, paddingVertical: 8 },
  skipText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#757575" },
});
