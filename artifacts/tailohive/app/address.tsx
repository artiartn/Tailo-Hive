import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const SAVED_ADDRESSES = [
  { id: "a1", type: "Home", name: "Rahul Sharma", line1: "42, Bandra West", line2: "Mumbai, Maharashtra 400050", phone: "+91 9876543210", is_default: true },
  { id: "a2", type: "Office", name: "Rahul Sharma", line1: "101, BKC Tower, Bandra Kurla Complex", line2: "Mumbai, Maharashtra 400051", phone: "+91 9876543210", is_default: false },
];

const ADDRESS_TYPES = ["Home", "Office", "Other"];

export default function AddressScreen() {
  const insets = useSafeAreaInsets();
  const [showForm, setShowForm] = useState(false);
  const [addrType, setAddrType] = useState("Home");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Saved Addresses</Text>
        {!showForm && (
          <TouchableOpacity onPress={() => setShowForm(true)}>
            <Ionicons name="add-circle-outline" size={24} color="#FF7043" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {!showForm && (
          <>
            <TouchableOpacity style={styles.addNewBtn} onPress={() => setShowForm(true)}>
              <Ionicons name="add-circle-outline" size={20} color="#FF7043" />
              <Text style={styles.addNewText}>Add New Address</Text>
            </TouchableOpacity>

            {SAVED_ADDRESSES.map((addr) => (
              <View key={addr.id} style={styles.addrCard}>
                <View style={styles.addrHeader}>
                  <View style={[styles.typeBadge, addr.type === "Home" ? { backgroundColor: "#E3F2FD" } : { backgroundColor: "#E8F5E9" }]}>
                    <Ionicons name={addr.type === "Home" ? "home-outline" : "briefcase-outline"} size={13} color={addr.type === "Home" ? "#1976D2" : "#388E3C"} />
                    <Text style={[styles.typeText, { color: addr.type === "Home" ? "#1976D2" : "#388E3C" }]}>{addr.type}</Text>
                  </View>
                  {addr.is_default && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultText}>Default</Text>
                    </View>
                  )}
                  <View style={{ flex: 1 }} />
                  <TouchableOpacity><Ionicons name="create-outline" size={18} color="#757575" /></TouchableOpacity>
                  <TouchableOpacity><Ionicons name="trash-outline" size={18} color="#757575" /></TouchableOpacity>
                </View>
                <Text style={styles.addrName}>{addr.name}</Text>
                <Text style={styles.addrLine}>{addr.line1}</Text>
                <Text style={styles.addrLine}>{addr.line2}</Text>
                <Text style={styles.addrPhone}>{addr.phone}</Text>
                {!addr.is_default && (
                  <TouchableOpacity style={styles.setDefaultBtn}>
                    <Text style={styles.setDefaultText}>Set as Default</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </>
        )}

        {showForm && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Add New Address</Text>

            <Text style={styles.fieldLabel}>Address Type</Text>
            <View style={styles.typeRow}>
              {ADDRESS_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.typeBtn, addrType === t && styles.typeBtnActive]}
                  onPress={() => setAddrType(t)}
                >
                  <Text style={[styles.typeBtnText, addrType === t && { color: "#FF7043" }]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {[
              { label: "Full Name", placeholder: "Enter full name" },
              { label: "Phone Number", placeholder: "+91 XXXXXXXXXX" },
              { label: "Address Line 1", placeholder: "House/flat no., Building name" },
              { label: "Address Line 2", placeholder: "Street, Locality" },
              { label: "City", placeholder: "City" },
              { label: "State", placeholder: "State" },
              { label: "Pincode", placeholder: "6-digit pincode" },
            ].map((f) => (
              <View key={f.label} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{f.label}</Text>
                <TextInput style={styles.input} placeholder={f.placeholder} placeholderTextColor="#BDBDBD" />
              </View>
            ))}

            <View style={styles.formActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowForm(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={() => setShowForm(false)}>
                <Text style={styles.saveBtnText}>Save Address</Text>
              </TouchableOpacity>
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
  addNewBtn: { flexDirection: "row", alignItems: "center", gap: 8, borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", borderRadius: 16, padding: 14, justifyContent: "center" },
  addNewText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  addrCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  addrHeader: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 4 },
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
  formActions: { flexDirection: "row", gap: 10, marginTop: 6 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  cancelText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  saveBtn: { flex: 2, backgroundColor: "#FF7043", borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  saveBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
