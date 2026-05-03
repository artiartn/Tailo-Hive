import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const PET_TYPES = ["Dog", "Cat"];
const ACTIVITY_LEVELS = ["Low", "Moderate", "High", "Very High"];
const LIFE_STAGES = ["Puppy/Kitten", "Adult", "Senior"];
const WEIGHT_RANGES = ["< 5kg", "5-10kg", "10-20kg", "20-35kg", "> 35kg"];

function calcCalories(petType: string, weight: string, activity: string, stage: string) {
  const baseWeights: Record<string, number> = { "< 5kg": 3, "5-10kg": 7.5, "10-20kg": 15, "20-35kg": 27, "> 35kg": 40 };
  const w = baseWeights[weight] ?? 10;
  const actMult: Record<string, number> = { Low: 1.2, Moderate: 1.4, High: 1.6, "Very High": 1.8 };
  const stageMult: Record<string, number> = { "Puppy/Kitten": 1.8, Adult: 1.0, Senior: 0.9 };
  const typeMult = petType === "Cat" ? 0.85 : 1;
  const rer = 70 * Math.pow(w, 0.75);
  return Math.round(rer * (actMult[activity] ?? 1.4) * (stageMult[stage] ?? 1) * typeMult);
}

export default function NutritionCalculatorScreen() {
  const insets = useSafeAreaInsets();
  const [petType, setPetType] = useState("Dog");
  const [weight, setWeight] = useState("5-10kg");
  const [activity, setActivity] = useState("Moderate");
  const [stage, setStage] = useState("Adult");
  const [calculated, setCalculated] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const calories = calcCalories(petType, weight, activity, stage);
  const protein = Math.round(calories * 0.25 / 4);
  const fat = Math.round(calories * 0.15 / 9);
  const carbs = Math.round(calories * 0.6 / 4);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Nutrition Calculator</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: bottomPad }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={{ fontSize: 48 }}>🥗</Text>
          <View>
            <Text style={styles.heroTitle}>Calculate Daily{"\n"}Nutrition Needs</Text>
            <Text style={styles.heroSub}>Personalized for your pet</Text>
          </View>
        </View>

        {/* Pet type */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Pet Type</Text>
          <View style={styles.optionRow}>
            {PET_TYPES.map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.optionBtn, petType === t && styles.optionBtnActive]}
                onPress={() => { setPetType(t); setCalculated(false); }}
              >
                <Text style={{ fontSize: 28 }}>{t === "Dog" ? "🐶" : "🐱"}</Text>
                <Text style={[styles.optionText, petType === t && { color: "#FF7043" }]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Weight */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Weight Range</Text>
          <View style={styles.optionRow}>
            {WEIGHT_RANGES.map((w) => (
              <TouchableOpacity
                key={w}
                style={[styles.smallBtn, weight === w && styles.smallBtnActive]}
                onPress={() => { setWeight(w); setCalculated(false); }}
              >
                <Text style={[styles.smallBtnText, weight === w && { color: "#FF7043" }]}>{w}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Life stage */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Life Stage</Text>
          <View style={styles.optionRow}>
            {LIFE_STAGES.map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.optionBtn, stage === s && styles.optionBtnActive]}
                onPress={() => { setStage(s); setCalculated(false); }}
              >
                <Text style={[styles.optionText, stage === s && { color: "#FF7043" }]}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Activity */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Activity Level</Text>
          <View style={styles.optionRow}>
            {ACTIVITY_LEVELS.map((a) => (
              <TouchableOpacity
                key={a}
                style={[styles.smallBtn, activity === a && styles.smallBtnActive]}
                onPress={() => { setActivity(a); setCalculated(false); }}
              >
                <Text style={[styles.smallBtnText, activity === a && { color: "#FF7043" }]}>{a}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.calcBtn} onPress={() => setCalculated(true)}>
          <Ionicons name="calculator-outline" size={20} color="#FFFFFF" />
          <Text style={styles.calcBtnText}>Calculate Nutrition</Text>
        </TouchableOpacity>

        {calculated && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Daily Requirements</Text>
            <View style={styles.caloriesRow}>
              <Text style={styles.caloriesNum}>{calories}</Text>
              <Text style={styles.caloriesUnit}>kcal/day</Text>
            </View>
            <View style={styles.macrosGrid}>
              {[
                { label: "Protein", value: `${protein}g`, color: "#FF7043", pct: "25%" },
                { label: "Fats", value: `${fat}g`, color: "#FFC107", pct: "15%" },
                { label: "Carbs", value: `${carbs}g`, color: "#4DB6AC", pct: "60%" },
              ].map((m) => (
                <View key={m.label} style={styles.macroCard}>
                  <View style={[styles.macroBar, { backgroundColor: m.color }]} />
                  <Text style={[styles.macroValue, { color: m.color }]}>{m.value}</Text>
                  <Text style={styles.macroLabel}>{m.label}</Text>
                  <Text style={styles.macroPct}>{m.pct}</Text>
                </View>
              ))}
            </View>
            <View style={styles.tipBox}>
              <Ionicons name="bulb-outline" size={18} color="#FF7043" />
              <Text style={styles.tipText}>
                Divide into 2-3 meals per day. Adjust portions based on your pet's body condition and consult your vet regularly.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#E0F2F1", borderRadius: 20, padding: 20 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 12 },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A" },
  optionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  optionBtn: { flex: 1, minWidth: 80, alignItems: "center", gap: 4, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 12, backgroundColor: "#FAFAFA" },
  optionBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  optionText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238", textAlign: "center" },
  smallBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA" },
  smallBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  smallBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  calcBtn: { backgroundColor: "#FF7043", borderRadius: 16, paddingVertical: 15, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  calcBtnText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  resultCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 16, gap: 14 },
  resultTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A" },
  caloriesRow: { flexDirection: "row", alignItems: "flex-end", gap: 6 },
  caloriesNum: { fontFamily: "Fraunces_700Bold", fontSize: 48, color: "#FF7043" },
  caloriesUnit: { fontFamily: "Nunito_600SemiBold", fontSize: 15, color: "#757575", paddingBottom: 6 },
  macrosGrid: { flexDirection: "row", gap: 10 },
  macroCard: { flex: 1, alignItems: "center", gap: 4, padding: 10, backgroundColor: "#F5F5F5", borderRadius: 14 },
  macroBar: { width: "100%", height: 4, borderRadius: 2 },
  macroValue: { fontFamily: "Nunito_700Bold", fontSize: 16 },
  macroLabel: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  macroPct: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#BDBDBD" },
  tipBox: { flexDirection: "row", alignItems: "flex-start", gap: 8, backgroundColor: "#FFF3F0", borderRadius: 12, padding: 12 },
  tipText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#263238", flex: 1, lineHeight: 20 },
});
