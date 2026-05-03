import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, FlatList, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_PETS } from "@/data/mockData";

const SPECIES_EMOJI: Record<string, string> = { dog: "🐶", cat: "🐱", bird: "🐦", fish: "🐟", rabbit: "🐰", other: "🦎" };
const SPECIES_LIST = ["dog", "cat", "bird", "fish", "rabbit", "other"];

type Pet = typeof MOCK_PETS[0] & { [key: string]: any };

export default function PetsScreen() {
  const insets = useSafeAreaInsets();
  const [pets, setPets] = useState<Pet[]>(MOCK_PETS);
  const [showForm, setShowForm] = useState(false);
  const [editPet, setEditPet] = useState<Pet | null>(null);
  const [formName, setFormName] = useState("");
  const [formBreed, setFormBreed] = useState("");
  const [formSpecies, setFormSpecies] = useState("dog");
  const [formAge, setFormAge] = useState("");
  const [formWeight, setFormWeight] = useState("");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const openAdd = () => {
    setEditPet(null);
    setFormName("");
    setFormBreed("");
    setFormSpecies("dog");
    setFormAge("");
    setFormWeight("");
    setShowForm(true);
  };

  const openEdit = (pet: Pet) => {
    setEditPet(pet);
    setFormName(pet.name);
    setFormBreed(pet.breed);
    setFormSpecies(pet.species);
    setFormAge(String(Math.floor((pet.age_months ?? 12) / 12)));
    setFormWeight(String(pet.weight_kg ?? ""));
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formName.trim()) { Alert.alert("Enter pet name"); return; }
    if (editPet) {
      setPets((prev) => prev.map((p) => p.id === editPet.id ? {
        ...p, name: formName, breed: formBreed || p.breed, species: formSpecies as "dog" | "cat",
        age_months: parseInt(formAge || "1") * 12,
        weight_kg: parseFloat(formWeight || "0"),
      } : p));
    } else {
      const newPet: Pet = {
        id: `p_${Date.now()}`,
        name: formName,
        breed: formBreed || "Mixed Breed",
        species: formSpecies as "dog" | "cat",
        age_months: parseInt(formAge || "1") * 12,
        weight_kg: parseFloat(formWeight || "5"),
        is_primary: pets.length === 0,
        avatar_url: `https://picsum.photos/seed/newpet${Date.now()}/200/200`,
        health_records: [],
      };
      setPets((prev) => [...prev, newPet]);
    }
    setShowForm(false);
  };

  const handleDelete = (petId: string) => {
    Alert.alert("Remove Pet", "Are you sure you want to remove this pet?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => setPets((prev) => prev.filter((p) => p.id !== petId)) },
    ]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>My Pets</Text>
        <TouchableOpacity style={styles.addBtn} onPress={openAdd}>
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.addText}>Add Pet</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={pets}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <TouchableOpacity style={styles.addCard} onPress={openAdd}>
            <Text style={{ fontSize: 40 }}>🐾</Text>
            <Text style={styles.addCardText}>Add Your First Pet</Text>
          </TouchableOpacity>
        }
        ListFooterComponent={
          pets.length > 0 ? (
            <TouchableOpacity style={styles.addCardFooter} onPress={openAdd}>
              <Ionicons name="add-circle-outline" size={28} color="#FF7043" />
              <Text style={styles.addCardText}>Add a New Pet</Text>
            </TouchableOpacity>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.petCard}
            activeOpacity={0.88}
            onPress={() => router.push(`/pet-profile/${item.id}` as any)}
          >
            <View style={styles.petAvatarRing}>
              <Image source={{ uri: item.avatar_url }} style={styles.petAvatar} contentFit="cover" />
            </View>
            <View style={styles.petInfo}>
              <View style={styles.petNameRow}>
                <Text style={styles.petName}>{item.name}</Text>
                {item.is_primary && (
                  <View style={styles.primaryBadge}>
                    <Text style={styles.primaryText}>Primary</Text>
                  </View>
                )}
              </View>
              <Text style={styles.petBreed}>{SPECIES_EMOJI[item.species]} {item.breed}</Text>
              <Text style={styles.petAge}>{Math.floor((item.age_months ?? 0) / 12)} yrs · {item.weight_kg}kg</Text>
            </View>
            <View style={styles.petActions}>
              <TouchableOpacity style={styles.petActionBtn} onPress={() => openEdit(item)}>
                <Ionicons name="pencil-outline" size={18} color="#263238" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.petActionBtn} onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash-outline" size={16} color="#F44336" />
              </TouchableOpacity>
              {!item.is_primary && (
                <TouchableOpacity style={styles.petActionBtn} onPress={() =>
                  setPets((p) => p.map((pp) => ({ ...pp, is_primary: pp.id === item.id })))
                }>
                  <Ionicons name="star-outline" size={18} color="#FF7043" />
                </TouchableOpacity>
              )}
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Add/Edit Modal */}
      <Modal visible={showForm} animationType="slide" transparent onRequestClose={() => setShowForm(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowForm(false)} />
        <View style={[styles.modalSheet, { paddingBottom: Platform.OS === "web" ? 20 : insets.bottom + 16 }]}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>{editPet ? `Edit ${editPet.name}` : "Add New Pet"}</Text>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 14 }}>
            {/* Species */}
            <View>
              <Text style={styles.formLabel}>Pet Type</Text>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
                {SPECIES_LIST.map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[styles.speciesBtn, formSpecies === s && styles.speciesBtnActive]}
                    onPress={() => setFormSpecies(s)}
                  >
                    <Text style={{ fontSize: 18 }}>{SPECIES_EMOJI[s]}</Text>
                    <Text style={[styles.speciesLabel, formSpecies === s && { color: "#FF7043" }]}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View>
              <Text style={styles.formLabel}>Pet Name *</Text>
              <TextInput style={styles.formInput} value={formName} onChangeText={setFormName} placeholder="e.g. Bruno" placeholderTextColor="#BDBDBD" />
            </View>
            <View>
              <Text style={styles.formLabel}>Breed</Text>
              <TextInput style={styles.formInput} value={formBreed} onChangeText={setFormBreed} placeholder="e.g. Golden Retriever" placeholderTextColor="#BDBDBD" />
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Age (years)</Text>
                <TextInput style={styles.formInput} value={formAge} onChangeText={setFormAge} placeholder="2" placeholderTextColor="#BDBDBD" keyboardType="numeric" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.formLabel}>Weight (kg)</Text>
                <TextInput style={styles.formInput} value={formWeight} onChangeText={setFormWeight} placeholder="5" placeholderTextColor="#BDBDBD" keyboardType="numeric" />
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowForm(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>{editPet ? "Save Changes" : "Add Pet"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "#FF7043", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  addText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  list: { padding: 16, gap: 12 },
  petCard: { backgroundColor: "#FFFFFF", borderRadius: 16, flexDirection: "row", alignItems: "center", padding: 14, gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  petAvatarRing: { width: 60, height: 60, borderRadius: 30, borderWidth: 2.5, borderColor: "#FF7043", overflow: "hidden" },
  petAvatar: { width: "100%", height: "100%" },
  petInfo: { flex: 1 },
  petNameRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  petName: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  primaryBadge: { backgroundColor: "#E0F2F1", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  primaryText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#4DB6AC" },
  petBreed: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2 },
  petAge: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", marginTop: 1 },
  petActions: { flexDirection: "column", gap: 6 },
  petActionBtn: { width: 34, height: 34, borderRadius: 17, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  addCard: { borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", borderRadius: 16, paddingVertical: 40, alignItems: "center", gap: 8, backgroundColor: "#FFF3F0" },
  addCardFooter: { borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", borderRadius: 16, paddingVertical: 20, alignItems: "center", gap: 8, backgroundColor: "#FFF3F0" },
  addCardText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  modalOverlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.5)" },
  modalSheet: { position: "absolute", bottom: 0, left: 0, right: 0, backgroundColor: "#FFFFFF", borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingTop: 12, paddingHorizontal: 16, maxHeight: "85%" },
  modalHandle: { width: 40, height: 4, backgroundColor: "#EEEEEE", borderRadius: 2, alignSelf: "center", marginBottom: 16 },
  modalTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", marginBottom: 16 },
  formLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238", marginBottom: 6 },
  formInput: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", backgroundColor: "#FAFAFA" },
  speciesBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FAFAFA" },
  speciesBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  speciesLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238" },
  modalActions: { flexDirection: "row", gap: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: "#EEEEEE", marginTop: 8 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  cancelText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  saveBtn: { flex: 2, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  saveBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
