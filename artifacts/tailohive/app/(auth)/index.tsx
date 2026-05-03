import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "@/contexts/AuthContext";

const { width, height } = Dimensions.get("window");
const MIN_DISPLAY = 1800;

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const { isLoggedIn, isLoading } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.75)).current;
  const startTime = useRef(Date.now());
  const navigated = useRef(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: false,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (navigated.current) return;

    const elapsed = Date.now() - startTime.current;
    const remaining = Math.max(0, MIN_DISPLAY - elapsed);

    const timer = setTimeout(async () => {
      navigated.current = true;
      if (isLoggedIn) {
        router.replace("/(tabs)");
        return;
      }
      const seen = await AsyncStorage.getItem("onboarding_seen");
      router.replace(seen ? "/(auth)/login" : "/(auth)/onboarding");
    }, remaining);

    return () => clearTimeout(timer);
  }, [isLoading, isLoggedIn]);

  return (
    <LinearGradient
      colors={["#FF7043", "#E64A19"]}
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.logoContainer,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.pawCircle}>
            <Text style={styles.pawIcon}>🐾</Text>
          </View>
          <Text style={styles.brand}>TailoHive</Text>
          <Text style={styles.tagline}>For Every Paw, With Love</Text>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: { alignItems: "center", gap: 16 },
  pawCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  pawIcon: { fontSize: 48 },
  brand: {
    fontFamily: "Fraunces_700Bold",
    fontSize: 36,
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  tagline: {
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    marginTop: 4,
  },
});
