import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Linking, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const FAQS = [
  { category: "Orders", items: [
    { q: "How can I track my order?", a: "Go to Profile > My Orders > Select the order > Track. You'll see real-time updates from our delivery partner." },
    { q: "How do I cancel an order?", a: "You can cancel orders before they are shipped. Go to My Orders and tap 'Cancel'. Refund will be credited within 5-7 business days." },
    { q: "What is the return policy?", a: "We accept returns within 7 days of delivery for eligible products in original condition. Open boxes for food/treats are not eligible." },
  ]},
  { category: "Payment", items: [
    { q: "What payment methods are accepted?", a: "UPI, Credit/Debit Cards, Net Banking, TailoHive Wallet, and Cash on Delivery." },
    { q: "Is it safe to save my card?", a: "Yes, card details are stored securely with RBI-compliant tokenization. We never store raw card numbers." },
  ]},
  { category: "Services", items: [
    { q: "How do I book a vet consultation?", a: "Go to Services > Vet Consult, choose chat/video/call or in-person, select a vet and time slot, then complete booking." },
    { q: "Can I reschedule a grooming appointment?", a: "Yes, rescheduling is free up to 4 hours before the appointment. Go to Bookings > Grooming > Reschedule." },
  ]},
];

const CONTACT = [
  { icon: "chatbubble-ellipses-outline", label: "Chat with Bobu", sub: "AI assistant · instant replies", color: "#FF7043", action: "bobu" },
  { icon: "call-outline", label: "Call Us", sub: "1800-123-4567 (toll free)", color: "#4DB6AC", action: "call" },
  { icon: "mail-outline", label: "Email Us", sub: "help@tailohive.com", color: "#263238", action: "email" },
];

export default function HelpScreen() {
  const insets = useSafeAreaInsets();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [ticketSent, setTicketSent] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const handleContact = (action: string) => {
    switch (action) {
      case "bobu":
        router.push("/bobu-chat" as any);
        break;
      case "call":
        Linking.canOpenURL("tel:18001234567").then((can) => {
          if (can) Linking.openURL("tel:18001234567");
          else Alert.alert("Call Us", "1800-123-4567\n(Toll-free, Mon-Sun 8AM-10PM)");
        });
        break;
      case "email":
        Linking.canOpenURL("mailto:help@tailohive.com").then((can) => {
          if (can) Linking.openURL("mailto:help@tailohive.com?subject=TailoHive Support Request");
          else Alert.alert("Email Us", "help@tailohive.com");
        });
        break;
    }
  };

  const handleTicket = () => {
    if (!message.trim()) { Alert.alert("Enter your issue description"); return; }
    setTicketSent(true);
    setMessage("");
    setTimeout(() => setTicketSent(false), 4000);
  };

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
          <Text style={styles.bannerEmoji}>🐶</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Hi! I'm Bobu 👋</Text>
            <Text style={styles.bannerSub}>TailoHive's AI assistant. I can help with most questions instantly!</Text>
          </View>
        </View>

        {/* Contact options */}
        <View style={styles.contactSection}>
          {CONTACT.map((c) => (
            <TouchableOpacity
              key={c.action}
              style={styles.contactCard}
              onPress={() => handleContact(c.action)}
              activeOpacity={0.85}
            >
              <View style={[styles.contactIconBg, { backgroundColor: c.color + "18" }]}>
                <Ionicons name={c.icon as any} size={22} color={c.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.contactLabel}>{c.label}</Text>
                <Text style={styles.contactSub}>{c.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color="#BDBDBD" />
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQs */}
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {FAQS.map((cat) => (
          <View key={cat.category} style={styles.faqCat}>
            <Text style={styles.faqCatTitle}>{cat.category}</Text>
            <View style={styles.faqCard}>
              {cat.items.map((item) => {
                const key = `${cat.category}-${item.q}`;
                const isOpen = expanded === key;
                return (
                  <View key={key}>
                    <TouchableOpacity
                      style={styles.faqRow}
                      onPress={() => setExpanded(isOpen ? null : key)}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.faqQ}>{item.q}</Text>
                      <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={16} color="#BDBDBD" />
                    </TouchableOpacity>
                    {isOpen && <Text style={styles.faqA}>{item.a}</Text>}
                  </View>
                );
              })}
            </View>
          </View>
        ))}

        {/* Submit ticket */}
        <View style={styles.ticketSection}>
          <Text style={styles.sectionTitle}>Submit a Ticket</Text>
          <View style={styles.ticketCard}>
            <TextInput
              style={styles.ticketInput}
              value={message}
              onChangeText={setMessage}
              placeholder="Describe your issue in detail..."
              placeholderTextColor="#BDBDBD"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            {ticketSent ? (
              <View style={styles.ticketSuccess}>
                <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                <Text style={styles.ticketSuccessText}>Ticket submitted! We'll respond within 24 hours.</Text>
              </View>
            ) : (
              <TouchableOpacity style={styles.ticketBtn} onPress={handleTicket} activeOpacity={0.85}>
                <Ionicons name="send-outline" size={16} color="#FFFFFF" />
                <Text style={styles.ticketBtnText}>Submit Ticket</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  banner: { margin: 16, backgroundColor: "#FF7043", borderRadius: 16, padding: 16, flexDirection: "row", alignItems: "center", gap: 14 },
  bannerEmoji: { fontSize: 44 },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FFFFFF" },
  bannerSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "rgba(255,255,255,0.9)", lineHeight: 19, marginTop: 4 },
  contactSection: { paddingHorizontal: 16, gap: 10, marginBottom: 8 },
  contactCard: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  contactIconBg: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  contactLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  contactSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", paddingHorizontal: 16, marginBottom: 12, marginTop: 8 },
  faqCat: { paddingHorizontal: 16, marginBottom: 12 },
  faqCatTitle: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  faqCard: { backgroundColor: "#FFFFFF", borderRadius: 14, overflow: "hidden" },
  faqRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 14, gap: 10, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  faqQ: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", flex: 1 },
  faqA: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 20, paddingHorizontal: 14, paddingBottom: 14, backgroundColor: "#F9F9F9" },
  ticketSection: { marginBottom: 16 },
  ticketCard: { marginHorizontal: 16, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 12 },
  ticketInput: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", backgroundColor: "#F5F5F5", borderRadius: 12, padding: 12, minHeight: 100 },
  ticketSuccess: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#E8F5E9", borderRadius: 10, padding: 12 },
  ticketSuccessText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#4CAF50", flex: 1 },
  ticketBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingVertical: 13, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  ticketBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
});
