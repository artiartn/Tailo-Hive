import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PET_TYPES = [
  { id: "dog", label: "Dog", emoji: "🐶" },
  { id: "cat", label: "Cat", emoji: "🐱" },
  { id: "bird", label: "Bird", emoji: "🐦" },
  { id: "fish", label: "Fish", emoji: "🐟" },
  { id: "rabbit", label: "Rabbit", emoji: "🐰" },
  { id: "other", label: "Other", emoji: "🦎" },
];

export default function PetSetupScreen() {
  const insets = useSafeAreaInsets();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [petName, setPetName] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    router.replace("/(tabs)");
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFF8F5" }}
      contentContainerStyle={[
        styles.container,
        {
          paddingTop: insets.top + (Platform.OS === "web" ? 67 : 20),
          paddingBottom: insets.bottom + (Platform.OS === "web" ? 34 : 32),
        },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.emoji}>🐾</Text>
      <Text style={styles.title}>Tell us about{"\n"}your pet!</Text>
      <Text style={styles.subtitle}>Personalize your experience</Text>

      <Text style={styles.sectionLabel}>What type of pet do you have?</Text>
      <View style={styles.petGrid}>
        {PET_TYPES.map((pt) => (
          <TouchableOpacity
            key={pt.id}
            style={[
              styles.petTile,
              selectedType === pt.id && styles.petTileActive,
            ]}
            onPress={() => setSelectedType(pt.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.petEmoji}>{pt.emoji}</Text>
            <Text
              style={[
                styles.petLabel,
                selectedType === pt.id && styles.petLabelActive,
              ]}
            >
              {pt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.form}>
        {[
          { label: "Pet Name", value: petName, setter: setPetName, placeholder: "Buddy", type: "default" as const },
          { label: "Breed", value: breed, setter: setBreed, placeholder: "Golden Retriever", type: "default" as const },
          { label: "Age (months)", value: age, setter: setAge, placeholder: "24", type: "numeric" as const },
          { label: "Weight (kg)", value: weight, setter: setWeight, placeholder: "15.5", type: "decimal-pad" as const },
        ].map((field) => (
          <View key={field.label} style={styles.inputGroup}>
            <Text style={styles.inputLabel}>{field.label}</Text>
            <TextInput
              style={styles.input}
              value={field.value}
              onChangeText={field.setter}
              placeholder={field.placeholder}
              placeholderTextColor="#BDBDBD"
              keyboardType={field.type}
            />
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={[styles.goBtn, loading && { opacity: 0.7 }]}
        onPress={handleSubmit}
        disabled={loading}
        activeOpacity={0.85}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.goText}>Let's Go!</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/(tabs)")}
        style={styles.skipBtn}
        activeOpacity={0.7}
      >
        <Text style={styles.skipText}>Skip for now</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20 },
  emoji: { fontSize: 36, textAlign: "center" },
  title: {
    fontFamily: "Fraunces_700Bold",
    fontSize: 28,
    color: "#1A1A1A",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: "Nunito_400Regular",
    fontSize: 14,
    color: "#757575",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 28,
  },
  sectionLabel: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A", marginBottom: 14 },
  petGrid: { flexDirection: "row", flexWrap: "wrap", gap: 12, marginBottom: 28 },
  petTile: {
    width: "30%",
    aspectRatio: 1,
    backgroundColor: "#E0F2F1",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 2,
    borderColor: "transparent",
  },
  petTileActive: { backgroundColor: "#FF7043", borderColor: "#E64A19" },
  petEmoji: { fontSize: 32 },
  petLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  petLabelActive: { color: "#FFFFFF" },
  form: { gap: 14, marginBottom: 24 },
  inputGroup: { gap: 6 },
  inputLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: "Nunito_400Regular",
    fontSize: 15,
    color: "#1A1A1A",
    borderWidth: 1.5,
    borderColor: "#EEEEEE",
  },
  goBtn: {
    backgroundColor: "#FF7043",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  goText: { fontFamily: "Nunito_700Bold", fontSize: 16, color: "#FFFFFF" },
  skipBtn: { alignItems: "center", marginTop: 16, paddingVertical: 8 },
  skipText: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#757575" },
});
