import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const SAVED_CARDS = [
  { id: "c1", type: "visa", last4: "4242", holder: "Rahul Sharma", expiry: "12/27", is_default: true },
  { id: "c2", type: "mastercard", last4: "5555", holder: "Rahul Sharma", expiry: "08/26", is_default: false },
];

const UPI_IDS = [
  { id: "u1", upi: "rahul@ybl", provider: "PhonePe", is_default: true },
  { id: "u2", upi: "rahul.sharma@oksbi", provider: "Google Pay", is_default: false },
];

const CARD_BRAND_COLOR: Record<string, string> = {
  visa: "#1A1F71",
  mastercard: "#EB001B",
};

export default function PaymentMethodsScreen() {
  const insets = useSafeAreaInsets();
  const [showAddCard, setShowAddCard] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Payment Methods</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: bottomPad }}>
        {/* Cards */}
        <View>
          <Text style={styles.sectionTitle}>Saved Cards</Text>
          <View style={styles.cardsRow}>
            {SAVED_CARDS.map((card) => (
              <View key={card.id} style={[styles.cardWidget, { backgroundColor: CARD_BRAND_COLOR[card.type] }]}>
                {card.is_default && (
                  <View style={styles.cardDefaultBadge}>
                    <Text style={styles.cardDefaultText}>Default</Text>
                  </View>
                )}
                <Text style={styles.cardChip}>▬▬</Text>
                <Text style={styles.cardNumber}>•••• •••• •••• {card.last4}</Text>
                <View style={styles.cardFooter}>
                  <View>
                    <Text style={styles.cardHolderLabel}>CARDHOLDER</Text>
                    <Text style={styles.cardHolder}>{card.holder}</Text>
                  </View>
                  <View>
                    <Text style={styles.cardHolderLabel}>EXPIRES</Text>
                    <Text style={styles.cardHolder}>{card.expiry}</Text>
                  </View>
                  <Text style={styles.cardBrand}>{card.type.toUpperCase()}</Text>
                </View>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowAddCard(true)}>
            <Ionicons name="add-circle-outline" size={18} color="#FF7043" />
            <Text style={styles.addBtnText}>Add New Card</Text>
          </TouchableOpacity>
        </View>

        {/* UPI */}
        <View>
          <Text style={styles.sectionTitle}>Saved UPI IDs</Text>
          <View style={styles.upiList}>
            {UPI_IDS.map((upi) => (
              <View key={upi.id} style={styles.upiRow}>
                <View style={styles.upiIcon}>
                  <Text style={{ fontSize: 22 }}>💳</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.upiId}>{upi.upi}</Text>
                  <Text style={styles.upiProvider}>{upi.provider}</Text>
                </View>
                {upi.is_default && (
                  <View style={styles.defaultBadge}>
                    <Text style={styles.defaultText}>Default</Text>
                  </View>
                )}
                <TouchableOpacity>
                  <Ionicons name="trash-outline" size={18} color="#BDBDBD" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <Ionicons name="add-circle-outline" size={18} color="#FF7043" />
            <Text style={styles.addBtnText}>Add UPI ID</Text>
          </TouchableOpacity>
        </View>

        {/* Security note */}
        <View style={styles.secureNote}>
          <Ionicons name="shield-checkmark-outline" size={20} color="#4DB6AC" />
          <Text style={styles.secureText}>All payment methods are stored securely with 256-bit encryption and RBI-compliant tokenization.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  sectionTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 10, marginLeft: 2 },
  cardsRow: { gap: 12, marginBottom: 10 },
  cardWidget: { borderRadius: 18, padding: 20, gap: 16, position: "relative", overflow: "hidden" },
  cardDefaultBadge: { position: "absolute", top: 12, right: 12, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  cardDefaultText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#FFFFFF" },
  cardChip: { fontFamily: "Nunito_700Bold", fontSize: 20, color: "#FFC107" },
  cardNumber: { fontFamily: "Nunito_700Bold", fontSize: 18, color: "#FFFFFF", letterSpacing: 2 },
  cardFooter: { flexDirection: "row", alignItems: "flex-end", gap: 16 },
  cardHolderLabel: { fontFamily: "Nunito_400Regular", fontSize: 9, color: "rgba(255,255,255,0.7)", marginBottom: 2 },
  cardHolder: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
  cardBrand: { marginLeft: "auto", fontFamily: "Nunito_800ExtraBold", fontSize: 14, color: "rgba(255,255,255,0.85)", fontStyle: "italic" },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 8, justifyContent: "center", borderWidth: 1.5, borderColor: "#FF7043", borderStyle: "dashed", borderRadius: 14, padding: 12 },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FF7043" },
  upiList: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", marginBottom: 10 },
  upiRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  upiIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#F5F5F5", alignItems: "center", justifyContent: "center" },
  upiId: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  upiProvider: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  defaultBadge: { backgroundColor: "#E8F5E9", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  defaultText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#4CAF50" },
  secureNote: { flexDirection: "row", alignItems: "flex-start", gap: 10, backgroundColor: "#E0F2F1", borderRadius: 14, padding: 12 },
  secureText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", flex: 1, lineHeight: 20 },
});
