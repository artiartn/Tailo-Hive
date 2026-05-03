import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

interface Message {
  id: string;
  text: string;
  from: "user" | "bot";
  time: string;
}

const BOBU_RESPONSES: { keywords: string[]; reply: string }[] = [
  { keywords: ["order", "track", "shipping", "delivery"], reply: "You can track your order in Profile → My Orders → Track! 📦 Orders usually arrive in 2-4 days. Is there a specific order you need help with?" },
  { keywords: ["cancel", "return", "refund"], reply: "You can cancel orders before they're shipped from My Orders. Refunds are processed within 5-7 business days. 💰 Need me to guide you through the steps?" },
  { keywords: ["pay", "payment", "upi", "card", "cash"], reply: "We accept UPI (Google Pay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery! 💳 Which one would you like to use?" },
  { keywords: ["groom", "grooming", "bath", "shampoo"], reply: "Our grooming services include bath & blow-dry, haircuts, nail trimming, ear cleaning and more! 🐾 Book via Services → Grooming. Choose your preferred date and time!" },
  { keywords: ["vet", "doctor", "sick", "vaccine", "vaccination"], reply: "We have certified vets available 24/7 for chat, video, or call consultations! 🩺 Go to Services → Vet Consult. You can also book in-person or home visits." },
  { keywords: ["walk", "walker", "walking"], reply: "Our GPS-tracked dog walking service is available Mon-Sun! 🐕 Professional walkers send photo updates every 20 minutes. Book via Services → Dog Walking!" },
  { keywords: ["board", "boarding", "stay", "overnight"], reply: "Pet boarding is available at our partner facilities. 🏠 Your pet gets a comfy stay with meals and playtime. Book via Services → Boarding!" },
  { keywords: ["food", "diet", "nutrition", "eat"], reply: "We carry premium pet food brands like Royal Canin, Pedigree, Whiskas and more! 🍖 You can also use our Nutrition Calculator for personalized diet recommendations." },
  { keywords: ["coupon", "discount", "offer", "sale", "promo"], reply: "Check Profile → Coupons & Offers for the latest deals! 🏷️ We also have Flash Sales with up to 50% off. Turn on notifications so you never miss a deal!" },
  { keywords: ["wallet", "money", "balance", "tailohive wallet"], reply: "Your TailoHive Wallet lets you store money and earn cashback! 👛 Go to Profile → Wallet to add money via UPI, Card, or Net Banking. Minimum add: ₹10." },
  { keywords: ["refer", "referral", "friend", "invite"], reply: "Refer a friend and you BOTH get ₹100 wallet credit! 🎁 Share your unique code from Profile → Refer & Earn. There's no limit on referrals!" },
  { keywords: ["wishlist", "saved", "favorite"], reply: "Add products to your Wishlist from the product page! ❤️ Find all your saved items in Profile → Wishlist. You can move them to cart with one tap!" },
  { keywords: ["point", "tailpoint", "reward", "loyalty"], reply: "TailPoints are earned on every purchase! 🏆 100 TailPoints = ₹10 off your next order. Check your points in Profile → TailPoints." },
  { keywords: ["address", "location", "deliver to"], reply: "You can add multiple delivery addresses in Profile → Saved Addresses. 📍 We deliver across India!" },
  { keywords: ["app", "update", "crash", "bug", "error"], reply: "Sorry to hear you're having trouble! 😔 Please try restarting the app. If the issue persists, you can submit a ticket in Help → Submit a Ticket. Our team responds in 24 hours." },
  { keywords: ["hello", "hi", "hey", "hola", "namaste"], reply: "Hello there! 🐾 I'm Bobu, your TailoHive assistant! I'm here to help with orders, pet care, services, and anything else. What can I do for you today?" },
  { keywords: ["thank", "thanks", "great", "perfect", "awesome"], reply: "You're welcome! 😊 Happy to help! Is there anything else I can assist you with? Your pets deserve the best! 🐾" },
  { keywords: ["bye", "goodbye", "see you", "later"], reply: "Goodbye! 🐾 Have a pawsome day! Don't hesitate to come back if you need anything. Your furry friends are in good paws!" },
];

const QUICK_QUESTIONS = [
  "Track my order", "Return a product", "Book grooming", "Talk to a vet", "Apply coupon",
];

function getBobuReply(text: string): string {
  const lower = text.toLowerCase();
  for (const { keywords, reply } of BOBU_RESPONSES) {
    if (keywords.some((k) => lower.includes(k))) return reply;
  }
  return "Woof! 🐾 I'm not sure about that one. Let me connect you with our support team! You can also check our Help section for FAQs, or call us at 1800-123-4567 (toll-free Mon-Sun 8AM-10PM).";
}

function now() {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function BobuChatScreen() {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>([
    { id: "intro", text: "Hey there! 🐾 I'm Bobu, TailoHive's support assistant! I can help with orders, pet care, bookings, and more. What do you need help with today?", from: "bot", time: now() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const flatRef = useRef<FlatList>(null);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), text: text.trim(), from: "user", time: now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);

    const delay = 800 + Math.random() * 700;
    await new Promise((r) => setTimeout(r, delay));
    const reply = getBobuReply(text);
    const botMsg: Message = { id: `bot-${Date.now()}`, text: reply, from: "bot", time: now() };
    setMessages((m) => [...m, botMsg]);
    setTyping(false);
  };

  useEffect(() => {
    setTimeout(() => flatRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, typing]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#F5F5F5" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <View style={styles.bobuInfo}>
          <View style={styles.bobuAvatar}>
            <Text style={{ fontSize: 22 }}>🐶</Text>
          </View>
          <View>
            <Text style={styles.bobuName}>Bobu</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>Online · Always here to help!</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity onPress={() => router.push("/help" as any)}>
          <Ionicons name="help-circle-outline" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={typing ? (
          <View style={[styles.bubble, styles.botBubble, { paddingVertical: 10, paddingHorizontal: 14 }]}>
            <Text style={styles.typingDots}>● ● ●</Text>
          </View>
        ) : null}
        renderItem={({ item }) => (
          <View style={[styles.messageRow, item.from === "user" && styles.userRow]}>
            {item.from === "bot" && (
              <View style={styles.bobuAvatarSmall}>
                <Text style={{ fontSize: 14 }}>🐶</Text>
              </View>
            )}
            <View style={{ maxWidth: "78%" }}>
              <View style={[styles.bubble, item.from === "bot" ? styles.botBubble : styles.userBubble]}>
                <Text style={[styles.bubbleText, item.from === "user" && styles.userBubbleText]}>{item.text}</Text>
              </View>
              <Text style={[styles.timeText, item.from === "user" && { textAlign: "right" }]}>{item.time}</Text>
            </View>
          </View>
        )}
      />

      {messages.length === 1 && (
        <View style={styles.quickRow}>
          <Text style={styles.quickTitle}>Quick questions</Text>
          <View style={styles.quickChips}>
            {QUICK_QUESTIONS.map((q) => (
              <TouchableOpacity key={q} style={styles.quickChip} onPress={() => sendMessage(q)}>
                <Text style={styles.quickChipText}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <View style={[styles.inputBar, { paddingBottom: Platform.OS === "web" ? 16 : insets.bottom + 8 }]}>
        <TextInput
          style={styles.textInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type your question..."
          placeholderTextColor="#BDBDBD"
          multiline
          maxLength={500}
          onSubmitEditing={() => sendMessage(input)}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !input.trim() && { opacity: 0.4 }]}
          onPress={() => sendMessage(input)}
          disabled={!input.trim() || typing}
        >
          <Ionicons name="send" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 14, backgroundColor: "#FF7043", gap: 12 },
  bobuInfo: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  bobuAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.25)", alignItems: "center", justifyContent: "center" },
  bobuName: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FFFFFF" },
  onlineRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#B2DFD8" },
  onlineText: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "rgba(255,255,255,0.85)" },
  messageList: { padding: 16, gap: 12, paddingBottom: 8 },
  messageRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  userRow: { flexDirection: "row-reverse" },
  bobuAvatarSmall: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  bubble: { borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10 },
  botBubble: { backgroundColor: "#FFFFFF", borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: "#FF7043", borderBottomRightRadius: 4 },
  bubbleText: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", lineHeight: 22 },
  userBubbleText: { color: "#FFFFFF" },
  timeText: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#BDBDBD", marginTop: 4, paddingHorizontal: 4 },
  typingDots: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#BDBDBD", letterSpacing: 4 },
  quickRow: { paddingHorizontal: 16, paddingVertical: 10 },
  quickTitle: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#757575", marginBottom: 8 },
  quickChips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  quickChip: { backgroundColor: "#FFFFFF", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: "#FF7043" },
  quickChipText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  inputBar: { flexDirection: "row", alignItems: "flex-end", gap: 10, paddingHorizontal: 16, paddingTop: 10, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#F0F0F0" },
  textInput: { flex: 1, fontFamily: "Nunito_400Regular", fontSize: 14, color: "#1A1A1A", maxHeight: 100, backgroundColor: "#F5F5F5", borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" },
});
