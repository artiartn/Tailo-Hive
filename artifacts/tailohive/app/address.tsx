import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

type Address = {
  id: string; type: string; name: string; line1: string; line2: string;
  city: string; state: string; pincode: string; phone: string; is_default: boolean;
};

const INITIAL_ADDRESSES: Address[] = [
  { id: "a1", type: "Home", name: "Rahul Sharma", line1: "42, Bandra West", line2: "Near Sea View Apt", city: "Mumbai", state: "Maharashtra", pincode: "400050", phone: "+91 9876543210", is_default: true },
  { id: "a2", type: "Office", name: "Rahul Sharma", line1: "101, BKC Tower", line2: "Bandra Kurla Complex", city: "Mumbai", state: "Maharashtra", pincode: "400051", phone: "+91 9876543210", is_default: false },
];

const ADDRESS_TYPES = ["Home", "Office", "Other"];

const BLANK_FORM = { id: "", type: "Home", name: "", line1: "", line2: "", city: "", state: "", pincode: "", phone: "", is_default: false };

export default function AddressScreen() {
  const insets = useSafeAreaInsets();
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [form, setForm] = useState<Address>(BLANK_FORM);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const openAdd = () => {
    setForm({ ...BLANK_FORM, id: `a_${Date.now()}` });
    setIsEditing(false);
    setShowForm(true);
  };

  const openEdit = (addr: Address) => {
    setForm({ ...addr });
    setIsEditing(true);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || !form.line1.trim() || !form.city.trim()) {
      Alert.alert("Missing Info", "Please fill in name, address, and city");
      return;
    }
    if (isEditing) {
      setAddresses((prev) => prev.map((a) => a.id === form.id ? { ...form } : a));
    } else {
      const newAddr = { ...form };
      if (newAddr.is_default) {
        setAddresses((prev) => [...prev.map((a) => ({ ...a, is_default: false })), newAddr]);
      } else {
        setAddresses((prev) => [...prev, newAddr]);
      }
    }
    setShowForm(false);
    Alert.alert("Address Saved ✅", isEditing ? "Your address has been updated." : "New address added successfully.");
  };

  const handleDelete = (id: string) => {
    Alert.alert("Remove Address", "Are you sure you want to remove this address?", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: () => setAddresses((prev) => prev.filter((a) => a.id !== id)) },
    ]);
  };

  const setDefault = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, is_default: a.id === id })));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Saved Addresses</Text>
        {!showForm && (
          <TouchableOpacity onPress={openAdd}>
            <Ionicons name="add-circle-outline" size={24} color="#FF7043" />
          </TouchableOpacity>
        )}
      </View>

      {!showForm ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
          <TouchableOpacity style={styles.addNewBtn} onPress={openAdd}>
            <Ionicons name="add-circle-outline" size={20} color="#FF7043" />
            <Text style={styles.addNewText}>Add New Address</Text>
          </TouchableOpacity>

          {addresses.map((addr) => (
            <View key={addr.id} style={styles.addrCard}>
              <View style={styles.addrHeader}>
                <View style={[styles.typeBadge, { backgroundColor: addr.type === "Home" ? "#E3F2FD" : addr.type === "Office" ? "#E8F5E9" : "#FFF3F0" }]}>
                  <Ionicons name={addr.type === "Home" ? "home-outline" : addr.type === "Office" ? "briefcase-outline" : "location-outline"} size={13} color={addr.type === "Home" ? "#1976D2" : addr.type === "Office" ? "#388E3C" : "#FF7043"} />
                  <Text style={[styles.typeText, { color: addr.type === "Home" ? "#1976D2" : addr.type === "Office" ? "#388E3C" : "#FF7043" }]}>{addr.type}</Text>
                </View>
                {addr.is_default && (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultText}>Default</Text>
                  </View>
                )}
                <View style={{ flex: 1 }} />
                <TouchableOpacity onPress={() => openEdit(addr)}>
                  <Ionicons name="create-outline" size={20} color="#FF7043" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(addr.id)}>
                  <Ionicons name="trash-outline" size={20} color="#757575" />
                </TouchableOpacity>
              </View>
              <Text style={styles.addrName}>{addr.name}</Text>
              <Text style={styles.addrLine}>{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</Text>
              <Text style={styles.addrLine}>{addr.city}, {addr.state} {addr.pincode}</Text>
              <Text style={styles.addrPhone}>{addr.phone}</Text>
              {!addr.is_default && (
                <TouchableOpacity style={styles.setDefaultBtn} onPress={() => setDefault(addr.id)}>
                  <Text style={styles.setDefaultText}>Set as Default</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </ScrollView>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, paddingBottom: bottomPad }}>
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>{isEditing ? "Edit Address" : "Add New Address"}</Text>

            <Text style={styles.fieldLabel}>Address Type</Text>
            <View style={styles.typeRow}>
              {ADDRESS_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.typeBtn, form.type === t && styles.typeBtnActive]}
                  onPress={() => setForm((f) => ({ ...f, type: t }))}
                >
                  <Text style={[styles.typeBtnText, form.type === t && { color: "#FF7043" }]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {[
              { label: "Full Name *", key: "name", placeholder: "Enter full name" },
              { label: "Phone Number", key: "phone", placeholder: "+91 XXXXXXXXXX" },
              { label: "Address Line 1 *", key: "line1", placeholder: "House/flat no., Building name" },
              { label: "Address Line 2", key: "line2", placeholder: "Street, Locality (optional)" },
              { label: "City *", key: "city", placeholder: "City" },
              { label: "State", key: "state", placeholder: "State" },
              { label: "Pincode", key: "pincode", placeholder: "6-digit pincode" },
            ].map((f) => (
              <View key={f.key} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <TextInput
                  style={styles.input}
                  value={(form as any)[f.key]}
                  onChangeText={(v) => setForm((prev) => ({ ...prev, [f.key]: v }))}
                  placeholder={f.placeholder}
                  placeholderTextColor="#BDBDBD"
                  keyboardType={f.key === "phone" || f.key === "pincode" ? "phone-pad" : "default"}
                />
              </View>
            ))}

            <TouchableOpacity
              style={styles.defaultToggle}
              onPress={() => setForm((f) => ({ ...f, is_default: !f.is_default }))}
            >
              <View style={[styles.toggleCircle, form.is_default && styles.toggleCircleActive]}>
                {form.is_default && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
              <Text style={styles.fieldLabel}>Set as default address</Text>
            </TouchableOpacity>

            <View style={styles.formActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowForm(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>{isEditing ? "Update" : "Save Address"}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  addNewBtn: { flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", borderRadius: 16, padding: 14, justifyContent: "center" },
  addNewText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  addrCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  addrHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  typeBadge: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  typeText: { fontFamily: "Nunito_700Bold", fontSize: 12 },
  defaultBadge: { backgroundColor: "#E8F5E9", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3 },
  defaultText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#388E3C" },
  addrName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", marginTop: 4 },
  addrLine: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
  addrPhone: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575", marginTop: 4 },
  setDefaultBtn: { marginTop: 8, borderWidth: 1, borderColor: "#FF7043", borderRadius: 10, paddingVertical: 7, alignItems: "center" },
  setDefaultText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  formCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, gap: 0 },
  formTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", marginBottom: 14 },
  typeRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  typeBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: "#EEEEEE" },
  typeBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  typeBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  fieldGroup: { marginBottom: 12 },
  fieldLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", marginBottom: 6 },
  input: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", backgroundColor: "#FAFAFA" },
  defaultToggle: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  toggleCircle: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: "#BDBDBD", alignItems: "center", justifyContent: "center" },
  toggleCircleActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  formActions: { flexDirection: "row", gap: 10, marginTop: 6 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  cancelText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  saveBtn: { flex: 2, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  saveBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
