import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const PLANS = [
  {
    id: "basic",
    name: "Basic Shield",
    premium: 299,
    period: "month",
    color: "#B2DFD8",
    textColor: "#263238",
    coverage: "₹1,00,000",
    features: ["Accident coverage", "Basic illness", "Emergency hospitalization", "24/7 vet helpline"],
    deductible: "₹2,000",
  },
  {
    id: "standard",
    name: "Standard Care",
    premium: 599,
    period: "month",
    color: "#FF7043",
    textColor: "#FFFFFF",
    coverage: "₹3,00,000",
    features: ["All Basic features", "Dental coverage", "Vaccinations covered", "Diagnostics & lab tests", "Specialist visits"],
    deductible: "₹1,000",
    popular: true,
  },
  {
    id: "premium",
    name: "Premium Plus",
    premium: 999,
    period: "month",
    color: "#263238",
    textColor: "#FFFFFF",
    coverage: "₹5,00,000",
    features: ["All Standard features", "Hereditary conditions", "Behavioural therapy", "Alternative medicine", "No lifetime limit", "No deductible"],
    deductible: "₹0",
  },
];

export default function PetInsuranceScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState("standard");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Insurance</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + 80 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={{ fontSize: 52 }}>🛡️</Text>
          <View>
            <Text style={styles.heroTitle}>Protect Your Pet's{"\n"}Health & Your Wallet</Text>
            <Text style={styles.heroSub}>Cashless treatment at 5,000+ hospitals</Text>
          </View>
        </View>

        {/* Why choose */}
        <View style={styles.whyRow}>
          {[
            { icon: "flash-outline", label: "Instant Cashless", color: "#FF7043" },
            { icon: "shield-checkmark-outline", label: "No Breed Restriction", color: "#4DB6AC" },
            { icon: "timer-outline", label: "Quick Claim Process", color: "#9C27B0" },
          ].map((w) => (
            <View key={w.label} style={styles.whyCard}>
              <View style={[styles.whyIcon, { backgroundColor: w.color + "18" }]}>
                <Ionicons name={w.icon as any} size={22} color={w.color} />
              </View>
              <Text style={styles.whyLabel}>{w.label}</Text>
            </View>
          ))}
        </View>

        {/* Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Plan</Text>
          <View style={styles.plansList}>
            {PLANS.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[styles.planCard, selected === plan.id && styles.planCardActive]}
                onPress={() => setSelected(plan.id)}
                activeOpacity={0.9}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularText}>Most Popular</Text>
                  </View>
                )}
                <View style={[styles.planHeader, { backgroundColor: plan.color }]}>
                  <View>
                    <Text style={[styles.planName, { color: plan.textColor }]}>{plan.name}</Text>
                    <Text style={[styles.planCoverage, { color: plan.textColor + "CC" }]}>Coverage up to {plan.coverage}</Text>
                  </View>
                  <View>
                    <Text style={[styles.planPrice, { color: plan.textColor }]}>₹{plan.premium}</Text>
                    <Text style={[styles.planPeriod, { color: plan.textColor + "AA" }]}>/{plan.period}</Text>
                  </View>
                </View>
                <View style={styles.planBody}>
                  <View style={styles.deductibleRow}>
                    <Text style={styles.deductibleLabel}>Deductible:</Text>
                    <Text style={styles.deductibleValue}>{plan.deductible}</Text>
                  </View>
                  {plan.features.map((f) => (
                    <View key={f} style={styles.featureRow}>
                      <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                      <Text style={styles.featureText}>{f}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* CTA */}
      <View style={[styles.cta, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
        <View>
          <Text style={styles.ctaName}>{PLANS.find((p) => p.id === selected)?.name}</Text>
          <Text style={styles.ctaPrice}>₹{PLANS.find((p) => p.id === selected)?.premium}/mo</Text>
        </View>
        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>Get Insured</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#FFF3F0", margin: 16, borderRadius: 20, padding: 20 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  whyRow: { flexDirection: "row", gap: 10, paddingHorizontal: 16, marginBottom: 16 },
  whyCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, alignItems: "center", gap: 8 },
  whyIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  whyLabel: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238", textAlign: "center" },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  plansList: { gap: 14 },
  planCard: { backgroundColor: "#FFFFFF", borderRadius: 20, overflow: "hidden", borderWidth: 1.5, borderColor: "transparent" },
  planCardActive: { borderColor: "#FF7043" },
  popularBadge: { position: "absolute", top: 12, right: 12, zIndex: 10, backgroundColor: "#FFC107", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  popularText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#263238" },
  planHeader: { padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  planName: { fontFamily: "Fraunces_700Bold", fontSize: 20 },
  planCoverage: { fontFamily: "Nunito_400Regular", fontSize: 12, marginTop: 2 },
  planPrice: { fontFamily: "Fraunces_700Bold", fontSize: 26, textAlign: "right" },
  planPeriod: { fontFamily: "Nunito_400Regular", fontSize: 12, textAlign: "right" },
  planBody: { padding: 14, gap: 8 },
  deductibleRow: { flexDirection: "row", gap: 6, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: "#F5F5F5", marginBottom: 2 },
  deductibleLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  deductibleValue: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  featureRow: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  featureText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#263238", flex: 1, lineHeight: 19 },
  cta: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  ctaName: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  ctaPrice: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  ctaBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14 },
  ctaBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
