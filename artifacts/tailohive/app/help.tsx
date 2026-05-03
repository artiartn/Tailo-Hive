import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const FAQS = [
  { category: "Orders", items: [
    { q: "How can I track my order?", a: "Go to Profile > My Orders > Select the order > Track. You'll see real-time updates." },
    { q: "How do I cancel an order?", a: "You can cancel orders before they are shipped. Go to My Orders and select Cancel." },
    { q: "What is the return policy?", a: "We accept returns within 7 days of delivery for eligible products in original condition." },
  ]},
  { category: "Payment", items: [
    { q: "What payment methods are accepted?", a: "UPI, Credit/Debit Cards, Net Banking, Wallets, EMI, and Cash on Delivery." },
    { q: "Is it safe to save my card?", a: "Yes, card details are stored securely with RBI-compliant tokenization." },
  ]},
  { category: "Services", items: [
    { q: "How do I book a vet consultation?", a: "Go to Services > Vet Consult, select a vet and time slot, and complete payment." },
    { q: "Can I reschedule a grooming appointment?", a: "Yes, rescheduling is free up to 4 hours before the appointment." },
  ]},
];

const CONTACT = [
  { icon: "chatbubble-outline", label: "Live Chat", sub: "Avg. response 2 min", color: "#FF7043" },
  { icon: "call-outline", label: "Call Us", sub: "1800-XXX-XXXX (toll free)", color: "#4DB6AC" },
  { icon: "mail-outline", label: "Email Us", sub: "help@tailohive.com", color: "#263238" },
];

export default function HelpScreen() {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<string | null>(null);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Help & Support</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>🐾</Text>
          <View>
            <Text style={styles.bannerTitle}>How can we help?</Text>
            <Text style={styles.bannerSub}>We're here 24/7 for you and your pet</Text>
          </View>
        </View>

        {/* Contact options */}
        <View style={styles.contactRow}>
          {CONTACT.map((c) => (
            <TouchableOpacity key={c.label} style={styles.contactCard} activeOpacity={0.85}>
              <View style={[styles.contactIcon, { backgroundColor: c.color + "18" }]}>
                <Ionicons name={c.icon as any} size={22} color={c.color} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={styles.contactSub}>{c.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Raise ticket */}
        <TouchableOpacity style={styles.ticketCard} activeOpacity={0.88}>
          <View style={styles.ticketLeft}>
            <Ionicons name="ticket-outline" size={24} color="#FF7043" />
            <View>
              <Text style={styles.ticketTitle}>Raise a Ticket</Text>
              <Text style={styles.ticketSub}>For unresolved issues</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
        </TouchableOpacity>

        {/* FAQs */}
        {FAQS.map((section) => (
          <View key={section.category} style={styles.faqSection}>
            <Text style={styles.faqCategory}>{section.category}</Text>
            <View style={styles.faqCard}>
              {section.items.map((item, i) => {
                const key = `${section.category}-${i}`;
                const open = expanded === key;
                return (
                  <View key={i}>
                    <TouchableOpacity
                      style={[styles.faqRow, i < section.items.length - 1 && styles.faqRowBorder]}
                      onPress={() => setExpanded(open ? null : key)}
                      activeOpacity={0.8}
                    >
                      <Text style={[styles.faqQ, open && { color: "#FF7043" }]}>{item.q}</Text>
                      <Ionicons name={open ? "chevron-up" : "chevron-down"} size={18} color={open ? "#FF7043" : "#BDBDBD"} />
                    </TouchableOpacity>
                    {open && <Text style={styles.faqA}>{item.a}</Text>}
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  banner: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#FFF3F0", margin: 16, borderRadius: 20, padding: 16 },
  bannerEmoji: { fontSize: 40 },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  bannerSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  contactRow: { flexDirection: "row", gap: 10, paddingHorizontal: 16, marginBottom: 12 },
  contactCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 12, alignItems: "center", gap: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  contactIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  contactLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", textAlign: "center" },
  contactSub: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#757575", textAlign: "center" },
  ticketCard: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 16, padding: 14, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  ticketLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  ticketTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  ticketSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  faqSection: { paddingHorizontal: 16, marginBottom: 16 },
  faqCategory: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8, marginLeft: 4 },
  faqCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden" },
  faqRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14 },
  faqRowBorder: { borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  faqQ: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", flex: 1, paddingRight: 8 },
  faqA: { paddingHorizontal: 14, paddingBottom: 14, fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20 },
});
