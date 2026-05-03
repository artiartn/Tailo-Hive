import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const PLANS = [
  {
    id: "basic",
    name: "TailoPaw",
    price: 99,
    period: "month",
    color: "#B2DFD8",
    textColor: "#263238",
    perks: ["Free delivery on all orders", "Early access to sales", "Monthly vet consultation (1 session)"],
    badge: null,
  },
  {
    id: "pro",
    name: "TailoHive Pro",
    price: 249,
    period: "month",
    color: "#FF7043",
    textColor: "#FFFFFF",
    perks: ["All TailoPaw benefits", "5% cashback on every order", "3 monthly vet consultations", "Priority customer support", "Exclusive member discounts"],
    badge: "Most Popular",
  },
  {
    id: "elite",
    name: "TailoElite",
    price: 499,
    period: "month",
    color: "#263238",
    textColor: "#FFFFFF",
    perks: ["All Pro benefits", "10% cashback on every order", "Unlimited vet consultations", "Free grooming session/month", "Dedicated pet manager", "Premium content access"],
    badge: "Best Value",
  },
];

export default function SubscriptionScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState("pro");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const getPrice = (plan: typeof PLANS[0]) => {
    if (billing === "yearly") return Math.round(plan.price * 10);
    return plan.price;
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>TailoHive Memberships</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + 80 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>👑</Text>
          <Text style={styles.heroTitle}>Unlock the Best{"\n"}for Your Pet</Text>
          <Text style={styles.heroSub}>Save more, do more, love more</Text>
        </View>

        {/* Billing toggle */}
        <View style={styles.billingToggle}>
          <TouchableOpacity
            style={[styles.billingBtn, billing === "monthly" && styles.billingBtnActive]}
            onPress={() => setBilling("monthly")}
          >
            <Text style={[styles.billingText, billing === "monthly" && styles.billingTextActive]}>Monthly</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.billingBtn, billing === "yearly" && styles.billingBtnActive]}
            onPress={() => setBilling("yearly")}
          >
            <Text style={[styles.billingText, billing === "yearly" && styles.billingTextActive]}>
              Yearly <Text style={styles.saveBadge}>Save 17%</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plans */}
        <View style={styles.plans}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, selected === plan.id && styles.planCardActive]}
              onPress={() => setSelected(plan.id)}
              activeOpacity={0.9}
            >
              {plan.badge && (
                <View style={[styles.planBadge, { backgroundColor: plan.id === "pro" ? "#FF7043" : "#263238" }]}>
                  <Text style={styles.planBadgeText}>{plan.badge}</Text>
                </View>
              )}
              <View style={[styles.planHeader, { backgroundColor: plan.color }]}>
                <Text style={[styles.planName, { color: plan.textColor }]}>{plan.name}</Text>
                <View>
                  <Text style={[styles.planPrice, { color: plan.textColor }]}>₹{getPrice(plan)}</Text>
                  <Text style={[styles.planPeriod, { color: plan.textColor + "CC" }]}>/{billing === "yearly" ? "year" : "month"}</Text>
                </View>
              </View>
              <View style={styles.planPerks}>
                {plan.perks.map((perk) => (
                  <View key={perk} style={styles.perkRow}>
                    <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                    <Text style={styles.perkText}>{perk}</Text>
                  </View>
                ))}
              </View>
              {selected === plan.id && (
                <View style={styles.selectedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#FF7043" />
                  <Text style={styles.selectedText}>Selected</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={[styles.cta, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
        <View>
          <Text style={styles.ctaPlan}>{PLANS.find((p) => p.id === selected)?.name}</Text>
          <Text style={styles.ctaPrice}>₹{getPrice(PLANS.find((p) => p.id === selected)!)}
            <Text style={styles.ctaPeriod}>/{billing === "yearly" ? "yr" : "mo"}</Text>
          </Text>
        </View>
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>Subscribe Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", flex: 1 },
  hero: { backgroundColor: "#FFF3F0", margin: 16, borderRadius: 20, padding: 20, alignItems: "center", gap: 6 },
  heroEmoji: { fontSize: 48 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#1A1A1A", textAlign: "center" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  billingToggle: { flexDirection: "row", marginHorizontal: 16, backgroundColor: "#EEEEEE", borderRadius: 14, padding: 3, marginBottom: 16 },
  billingBtn: { flex: 1, paddingVertical: 10, borderRadius: 12, alignItems: "center" },
  billingBtnActive: { backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 },
  billingText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  billingTextActive: { color: "#1A1A1A" },
  saveBadge: { color: "#4CAF50", fontFamily: "Nunito_700Bold", fontSize: 12 },
  plans: { paddingHorizontal: 16, gap: 12 },
  planCard: { backgroundColor: "#FFFFFF", borderRadius: 20, overflow: "hidden", borderWidth: 1.5, borderColor: "transparent", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  planCardActive: { borderColor: "#FF7043" },
  planBadge: { position: "absolute", top: 12, right: 12, zIndex: 10, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  planBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FFFFFF" },
  planHeader: { padding: 18, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  planName: { fontFamily: "Fraunces_700Bold", fontSize: 20 },
  planPrice: { fontFamily: "Fraunces_700Bold", fontSize: 28, textAlign: "right" },
  planPeriod: { fontFamily: "Nunito_400Regular", fontSize: 12, textAlign: "right" },
  planPerks: { padding: 14, gap: 10 },
  perkRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  perkText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238", flex: 1, lineHeight: 19 },
  selectedBadge: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 14, paddingBottom: 12 },
  selectedText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  cta: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  ctaPlan: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  ctaPrice: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  ctaPeriod: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575" },
  ctaBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14 },
  ctaBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
