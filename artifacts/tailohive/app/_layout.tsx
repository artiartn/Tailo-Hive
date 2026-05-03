import {
  Fraunces_700Bold,
  useFonts as useFraunces,
} from "@expo-google-fonts/fraunces";
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  useFonts as useNunito,
} from "@expo-google-fonts/nunito";
import { setBaseUrl } from "@workspace/api-client-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Easing, Platform, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

if (process.env.EXPO_PUBLIC_DOMAIN) {
  setBaseUrl(`https://${process.env.EXPO_PUBLIC_DOMAIN}`);
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30000 } },
});

const { width } = Dimensions.get("window");
const USE_NATIVE_DRIVER = Platform.OS !== "web";

function AnimatedSplash({ onDone }: { onDone: () => void }) {
  const progress = useRef(new Animated.Value(0)).current;
  const pawScale = useRef(new Animated.Value(0)).current;
  const pawY = useRef(new Animated.Value(30)).current;
  const dogX = useRef(new Animated.Value(-100)).current;
  const boneX = useRef(new Animated.Value(width + 60)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(20)).current;
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    Animated.sequence([
      Animated.parallel([
        Animated.spring(pawScale, { toValue: 1, friction: 5, tension: 80, useNativeDriver: USE_NATIVE_DRIVER }),
        Animated.spring(pawY, { toValue: 0, friction: 5, tension: 80, useNativeDriver: USE_NATIVE_DRIVER }),
      ]),
      Animated.parallel([
        Animated.timing(dogX, { toValue: 0, duration: 700, easing: Easing.out(Easing.back(1.2)), useNativeDriver: USE_NATIVE_DRIVER }),
        Animated.timing(boneX, { toValue: 0, duration: 700, easing: Easing.out(Easing.back(1.2)), useNativeDriver: USE_NATIVE_DRIVER }),
      ]),
      Animated.parallel([
        Animated.timing(titleOpacity, { toValue: 1, duration: 400, useNativeDriver: USE_NATIVE_DRIVER }),
        Animated.timing(titleY, { toValue: 0, duration: 400, useNativeDriver: USE_NATIVE_DRIVER }),
        Animated.timing(progress, { toValue: 1, duration: 1200, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      ]),
    ]).start(() => {
      setTimeout(onDone, 300);
    });
  }, []);

  const barWidth = progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });

  return (
    <View style={splash.container}>
      <View style={splash.topArea}>
        <Animated.Text style={[splash.paw, { transform: [{ scale: pawScale }, { translateY: pawY }] }]}>
          🐾
        </Animated.Text>
        <View style={splash.creaturesRow}>
          <Animated.Text style={[splash.dog, { transform: [{ translateX: dogX }] }]}>🐕</Animated.Text>
          <View style={splash.spacer} />
          <Animated.Text style={[splash.bone, { transform: [{ translateX: boneX }] }]}>🦴</Animated.Text>
        </View>
      </View>

      <Animated.View style={[splash.titleBlock, { opacity: titleOpacity, transform: [{ translateY: titleY }] }]}>
        <Text style={splash.brandName}>TailoHive</Text>
        <Text style={splash.tagline}>For Every Paw, With Love</Text>
      </Animated.View>

      <View style={splash.progressArea}>
        <View style={splash.progressTrack}>
          <Animated.View style={[splash.progressFill, { width: barWidth }]} />
        </View>
      </View>
    </View>
  );
}

const splash = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center", gap: 32 },
  topArea: { alignItems: "center", gap: 20 },
  paw: { fontSize: 72 },
  creaturesRow: { flexDirection: "row", alignItems: "center", width: 220, justifyContent: "space-between" },
  dog: { fontSize: 48 },
  bone: { fontSize: 40 },
  spacer: { flex: 1 },
  titleBlock: { alignItems: "center", gap: 8 },
  brandName: { fontSize: 36, fontWeight: "800", color: "#FFFFFF", letterSpacing: 1 },
  tagline: { fontSize: 15, color: "rgba(255,255,255,0.85)", fontWeight: "500" },
  progressArea: { alignItems: "center", gap: 8 },
  progressTrack: { width: 220, height: 8, backgroundColor: "rgba(255,255,255,0.3)", borderRadius: 4, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#FFFFFF", borderRadius: 4 },
});

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="product/[productId]" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="cart" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="checkout" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="order/[orderId]" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="community/post/[postId]" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="bobu-chat" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="my-posts" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="saved-posts" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="wishlist" options={{ headerShown: false, presentation: "card" }} />
      <Stack.Screen name="user-profile" options={{ headerShown: false, presentation: "card" }} />
    </Stack>
  );
}

export default function RootLayout() {
  const [nunitoLoaded, nunitoError] = useNunito({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
  });

  const [frauncesLoaded, frauncesError] = useFraunces({
    Fraunces_700Bold,
  });

  const [splashDone, setSplashDone] = useState(false);

  const fontsLoaded = nunitoLoaded && frauncesLoaded;
  const fontError = nunitoError || frauncesError;
  const fontsReady = fontsLoaded || !!fontError;

  // Show splash until BOTH animation done AND fonts ready
  const ready = fontsReady && splashDone;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync();
    }
  }, [ready]);

  if (!ready) {
    return (
      <AnimatedSplash onDone={() => setSplashDone(true)} />
    );
  }

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <AuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <GestureHandlerRootView style={{ flex: 1 }}>
                    <KeyboardProvider>
                      <RootLayoutNav />
                    </KeyboardProvider>
                  </GestureHandlerRootView>
                </WishlistProvider>
              </CartProvider>
            </AuthProvider>
          </ThemeProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
