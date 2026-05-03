import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const CAUSES = [
  { id: "c1", name: "Street Animal Rescue", org: "Paw Rescue Mumbai", raised: 145000, goal: 200000, supporters: 342, image: "https://picsum.photos/seed/cause1/400/200" },
  { id: "c2", name: "Animal Shelter Food Fund", org: "Happy Paws Shelter", raised: 67000, goal: 100000, supporters: 189, image: "https://picsum.photos/seed/cause2/400/200" },
  { id: "c3", name: "Vet Care for Strays", org: "SPCA Mumbai", raised: 231000, goal: 300000, supporters: 512, image: "https://picsum.photos/seed/cause3/400/200" },
];

const AMOUNTS = [50, 100, 250, 500];

export default function DonateScreen() {
  const insets = useSafeAreaInsets();
  const [selectedCause, setSelectedCause] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [donated, setDonated] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  if (donated) {
    return (
      <View style={styles.thankYouPage}>
        <Text style={{ fontSize: 80 }}>🐾</Text>
        <Text style={styles.thankYouTitle}>Thank You!</Text>
        <Text style={styles.thankYouSub}>
          Your donation of ₹{selectedAmount ?? customAmount} will help animals in need. Every contribution counts!
        </Text>
        <TouchableOpacity style={styles.doneBtn} onPress={() => router.back()}>
          <Text style={styles.doneBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Donate for Pets</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + 80 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Every Paw Deserves{"\n"}a Second Chance</Text>
          <Text style={styles.heroSub}>Support animal shelters and rescues across India</Text>
        </View>

        {/* Impact stats */}
        <View style={styles.impactRow}>
          {[["1,043+", "Animals Helped"], ["50+", "Shelters"], ["₹10L+", "Funds Raised"]].map(([v, l]) => (
            <View key={l} style={styles.impactCard}>
              <Text style={styles.impactValue}>{v}</Text>
              <Text style={styles.impactLabel}>{l}</Text>
            </View>
          ))}
        </View>

        {/* Causes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose a Cause</Text>
          <View style={styles.causesList}>
            {CAUSES.map((cause) => {
              const pct = Math.round((cause.raised / cause.goal) * 100);
              return (
                <TouchableOpacity
                  key={cause.id}
                  style={[styles.causeCard, selectedCause === cause.id && styles.causeCardActive]}
                  onPress={() => setSelectedCause(cause.id)}
                  activeOpacity={0.9}
                >
                  <Image source={{ uri: cause.image }} style={styles.causeImg} contentFit="cover" />
                  <View style={styles.causeInfo}>
                    <View style={styles.causeOrgRow}>
                      <View style={styles.verifiedOrg}>
                        <Ionicons name="shield-checkmark" size={13} color="#4CAF50" />
                        <Text style={styles.orgName}>{cause.org}</Text>
                      </View>
                      {selectedCause === cause.id && <Ionicons name="checkmark-circle" size={20} color="#FF7043" />}
                    </View>
                    <Text style={styles.causeName}>{cause.name}</Text>
                    <View style={styles.progressTrack}>
                      <View style={[styles.progressFill, { width: `${pct}%` }]} />
                    </View>
                    <View style={styles.progressMeta}>
                      <Text style={styles.raised}>₹{(cause.raised / 1000).toFixed(0)}K raised</Text>
                      <Text style={styles.goal}>of ₹{(cause.goal / 1000).toFixed(0)}K · {pct}%</Text>
                    </View>
                    <Text style={styles.supporters}>{cause.supporters} supporters</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Amount */}
        {selectedCause && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Choose Amount</Text>
            <View style={styles.amountsGrid}>
              {AMOUNTS.map((amt) => (
                <TouchableOpacity
                  key={amt}
                  style={[styles.amountBtn, selectedAmount === amt && styles.amountBtnActive]}
                  onPress={() => { setSelectedAmount(amt); setCustomAmount(""); }}
                >
                  <Text style={[styles.amountText, selectedAmount === amt && styles.amountTextActive]}>₹{amt}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.customAmountRow}>
              <Text style={styles.customLabel}>Or enter custom amount:</Text>
              <TextInput
                style={styles.customInput}
                value={customAmount}
                onChangeText={(v) => { setCustomAmount(v); setSelectedAmount(null); }}
                placeholder="₹ Enter amount"
                placeholderTextColor="#BDBDBD"
                keyboardType="numeric"
              />
            </View>
          </View>
        )}
      </ScrollView>

      {selectedCause && (selectedAmount || customAmount) && (
        <View style={[styles.donateBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
          <View>
            <Text style={styles.donateTotal}>₹{selectedAmount ?? customAmount}</Text>
            <Text style={styles.donateSub}>One-time donation</Text>
          </View>
          <TouchableOpacity style={styles.donateBtn} onPress={() => setDonated(true)}>
            <Ionicons name="heart" size={16} color="#FFFFFF" />
            <Text style={styles.donateBtnText}>Donate Now</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  hero: { backgroundColor: "#FFF3F0", padding: 20, alignItems: "center", gap: 8 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 24, color: "#263238", textAlign: "center" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", textAlign: "center" },
  impactRow: { flexDirection: "row", gap: 10, padding: 16, paddingBottom: 0 },
  impactCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, alignItems: "center", gap: 2 },
  impactValue: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  impactLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", textAlign: "center" },
  section: { padding: 16 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  causesList: { gap: 12 },
  causeCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", borderWidth: 1.5, borderColor: "transparent" },
  causeCardActive: { borderColor: "#FF7043" },
  causeImg: { width: "100%", height: 130 },
  causeInfo: { padding: 12, gap: 6 },
  causeOrgRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  verifiedOrg: { flexDirection: "row", alignItems: "center", gap: 4 },
  orgName: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#4CAF50" },
  causeName: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#1A1A1A" },
  progressTrack: { height: 6, backgroundColor: "#EEEEEE", borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#FF7043", borderRadius: 3 },
  progressMeta: { flexDirection: "row", justifyContent: "space-between" },
  raised: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  goal: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  supporters: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD" },
  amountsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  amountBtn: { width: "47%", borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 14, paddingVertical: 14, alignItems: "center", backgroundColor: "#FFFFFF" },
  amountBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  amountText: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  amountTextActive: { color: "#FF7043" },
  customAmountRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10 },
  customLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  customInput: { flex: 1, borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontFamily: "Nunito_400Regular", fontSize: 15, color: "#1A1A1A" },
  donateBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 16, paddingTop: 12, backgroundColor: "#FFFFFF", shadowColor: "#000", shadowOffset: { width: 0, height: -2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 8 },
  donateTotal: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  donateSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  donateBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14, flexDirection: "row", alignItems: "center", gap: 8 },
  donateBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
  thankYouPage: { flex: 1, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", padding: 32, gap: 12 },
  thankYouTitle: { fontFamily: "Fraunces_700Bold", fontSize: 32, color: "#1A1A1A" },
  thankYouSub: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#757575", textAlign: "center", lineHeight: 24 },
  doneBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 40, paddingVertical: 14, marginTop: 16 },
  doneBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
