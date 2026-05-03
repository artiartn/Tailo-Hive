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
    { q: "What payment methods are accepted?", a: "UPI, Credit/Debit Cards, Net Banking, Wallets, EMI, and Cash on Delivery." },
    { q: "Is it safe to save my card?", a: "Yes, card details are stored securely with RBI-compliant tokenization. We never store raw card numbers." },
  ]},
  { category: "Services", items: [
    { q: "How do I book a vet consultation?", a: "Go to Services > Vet Consult, choose chat/video/call or in-person, select a vet and time slot, then complete booking." },
    { q: "Can I reschedule a grooming appointment?", a: "Yes, rescheduling is free up to 4 hours before the appointment. Go to Bookings > Grooming > Reschedule." },
  ]},
];

const CONTACT = [
  { icon: "chatbubble-ellipses-outline", label: "Live Chat", sub: "Avg. response 2 min", color: "#FF7043", action: "chat" },
  { icon: "call-outline", label: "Call Us", sub: "1800-XXX-XXXX (toll free)", color: "#4DB6AC", action: "call" },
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
      case "chat":
        Alert.alert("Live Chat", "Connecting you to a support agent...", [
          { text: "Start Chat", onPress: () => {} },
          { text: "Cancel", style: "cancel" },
        ]);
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
    setTimeout(() => setTicketSent(false), 3000);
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
          <Text style={styles.bannerEmoji}>🐾</Text>
          <View>
            <Text style={styles.bannerTitle}>How can we help?</Text>
            <Text style={styles.bannerSub}>We're here 24/7 for you and your pet</Text>
          </View>
        </View>

        {/* Contact options */}
        <View style={styles.contactRow}>
          {CONTACT.map((c) => (
            <TouchableOpacity key={c.label} style={styles.contactCard} activeOpacity={0.85} onPress={() => handleContact(c.action)}>
              <View style={[styles.contactIcon, { backgroundColor: c.color + "18" }]}>
                <Ionicons name={c.icon as any} size={24} color={c.color} />
              </View>
              <Text style={styles.contactLabel}>{c.label}</Text>
              <Text style={styles.contactSub}>{c.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit ticket */}
        <View style={styles.ticketCard}>
          <Text style={styles.ticketTitle}>Submit a Ticket</Text>
          <Text style={styles.ticketSub}>Describe your issue and our team will respond within 24 hours</Text>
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
            <View style={styles.ticketSent}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.ticketSentText}>Ticket submitted! We'll respond within 24 hours.</Text>
            </View>
          ) : (
            <TouchableOpacity style={styles.ticketBtn} onPress={handleTicket}>
              <Text style={styles.ticketBtnText}>Submit Ticket</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* FAQs */}
        {FAQS.map((section) => (
          <View key={section.category} style={styles.faqSection}>
            <Text style={styles.faqCategory}>{section.category}</Text>
            {section.items.map((item) => {
              const key = `${section.category}-${item.q}`;
              const open = expanded === key;
              return (
                <TouchableOpacity key={key} style={[styles.faqItem, open && styles.faqItemOpen]} onPress={() => setExpanded(open ? null : key)} activeOpacity={0.88}>
                  <View style={styles.faqHeader}>
                    <Text style={styles.faqQuestion}>{item.q}</Text>
                    <Ionicons name={open ? "chevron-up" : "chevron-down"} size={16} color="#757575" />
                  </View>
                  {open && <Text style={styles.faqAnswer}>{item.a}</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  banner: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#B2DFD8", margin: 16, borderRadius: 20, padding: 20 },
  bannerEmoji: { fontSize: 40 },
  bannerTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  bannerSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  contactRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginBottom: 16 },
  contactCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, alignItems: "center", gap: 6, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  contactIcon: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  contactLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", textAlign: "center" },
  contactSub: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#757575", textAlign: "center" },
  ticketCard: { backgroundColor: "#FFFFFF", marginHorizontal: 16, borderRadius: 20, padding: 16, marginBottom: 16, gap: 10 },
  ticketTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A" },
  ticketSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  ticketInput: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, padding: 12, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", height: 100, backgroundColor: "#FAFAFA" },
  ticketBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingVertical: 12, alignItems: "center" },
  ticketBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  ticketSent: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "#E8F5E9", borderRadius: 10, padding: 10 },
  ticketSentText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#388E3C", flex: 1 },
  faqSection: { marginHorizontal: 16, marginBottom: 12 },
  faqCategory: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", marginBottom: 8 },
  faqItem: { backgroundColor: "#FFFFFF", borderRadius: 14, padding: 14, marginBottom: 8, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  faqItemOpen: { borderLeftWidth: 3, borderLeftColor: "#FF7043" },
  faqHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 10 },
  faqQuestion: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A", flex: 1, lineHeight: 20 },
  faqAnswer: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", lineHeight: 21, marginTop: 8 },
});
