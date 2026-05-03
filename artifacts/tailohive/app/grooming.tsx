import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const SERVICES = [
  { id: "s1", name: "Bath & Dry", price: 499, duration: "45 min", icon: "water-outline", popular: true },
  { id: "s2", name: "Full Groom", price: 799, duration: "90 min", icon: "cut-outline", popular: false },
  { id: "s3", name: "Haircut Only", price: 349, duration: "30 min", icon: "cut-outline", popular: false },
  { id: "s4", name: "Nail Trim", price: 149, duration: "15 min", icon: "hand-right-outline", popular: false },
  { id: "s5", name: "Ear Cleaning", price: 199, duration: "20 min", icon: "medical-outline", popular: false },
  { id: "s6", name: "Spa Package", price: 1299, duration: "120 min", icon: "leaf-outline", popular: true },
];

const SLOTS = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];

const ADDONS = [
  { id: "a1", label: "De-shedding Treatment", price: 199 },
  { id: "a2", label: "Tick & Flea Treatment", price: 249 },
  { id: "a3", label: "Paw Massage", price: 149 },
];

const UPCOMING_DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    id: i.toString(),
    day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    num: d.getDate(),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
  };
});

export default function GroomingScreen() {
  const insets = useSafeAreaInsets();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [booked, setBooked] = useState(false);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const selected = SERVICES.find((s) => s.id === selectedService);
  const addonTotal = ADDONS.filter((a) => selectedAddons.has(a.id)).reduce((s, a) => s + a.price, 0);
  const total = (selected?.price ?? 0) + addonTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      Alert.alert("Booking Confirmed! ✅", `Your grooming appointment is confirmed for ${UPCOMING_DATES.find(d => d.id === selectedDate)?.day}, ${UPCOMING_DATES.find(d => d.id === selectedDate)?.num} ${UPCOMING_DATES.find(d => d.id === selectedDate)?.month} at ${selectedSlot}.\n\nYour groomer will arrive at your address.`, [
        { text: "View My Bookings", onPress: () => router.push("/bookings" as any) },
        { text: "OK" },
      ]);
    }, 1500);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Grooming</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad + 90 }}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroEmoji}>✂️</Text>
          <View>
            <Text style={styles.heroTitle}>At-Home Grooming</Text>
            <Text style={styles.heroSubtitle}>Professional groomers at your doorstep</Text>
          </View>
        </View>

        {/* Services */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Service</Text>
          <View style={styles.servicesGrid}>
            {SERVICES.map((svc) => (
              <TouchableOpacity
                key={svc.id}
                style={[styles.serviceCard, selectedService === svc.id && styles.serviceCardActive]}
                onPress={() => setSelectedService(svc.id)}
                activeOpacity={0.85}
              >
                {svc.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularText}>Popular</Text>
                  </View>
                )}
                <Ionicons name={svc.icon as any} size={26} color={selectedService === svc.id ? "#FF7043" : "#263238"} />
                <Text style={[styles.serviceName, selectedService === svc.id && { color: "#FF7043" }]}>{svc.name}</Text>
                <Text style={styles.servicePrice}>₹{svc.price}</Text>
                <Text style={styles.serviceDuration}>{svc.duration}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date Picker */}
        {selectedService && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Date</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
              {UPCOMING_DATES.map((d) => (
                <TouchableOpacity
                  key={d.id}
                  style={[styles.dateCard, selectedDate === d.id && styles.dateCardActive]}
                  onPress={() => setSelectedDate(d.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.dateDay, selectedDate === d.id && { color: "#FF7043" }]}>{d.day}</Text>
                  <Text style={[styles.dateNum, selectedDate === d.id && { color: "#FF7043" }]}>{d.num}</Text>
                  <Text style={[styles.dateMon, selectedDate === d.id && { color: "#FF7043" }]}>{d.month}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Time slots */}
        {selectedDate && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Time Slot</Text>
            <View style={styles.slotsGrid}>
              {SLOTS.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotBtn, selectedSlot === slot && styles.slotBtnActive]}
                  onPress={() => setSelectedSlot(slot)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.slotText, selectedSlot === slot && styles.slotTextActive]}>{slot}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Add-ons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add-ons</Text>
          {ADDONS.map((addon) => (
            <TouchableOpacity key={addon.id} style={styles.addonRow} onPress={() => toggleAddon(addon.id)} activeOpacity={0.8}>
              <View style={styles.addonLeft}>
                <View style={[styles.addonCheck, selectedAddons.has(addon.id) && styles.addonCheckActive]}>
                  {selectedAddons.has(addon.id) && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
                </View>
                <Text style={styles.addonLabel}>{addon.label}</Text>
              </View>
              <Text style={styles.addonPrice}>+₹{addon.price}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Book bar */}
      {selectedService && (
        <View style={[styles.bookBar, { paddingBottom: insets.bottom + (Platform.OS === "web" ? 16 : 0) }]}>
          <View>
            <Text style={styles.bookTotal}>₹{total}</Text>
            <Text style={styles.bookSub}>{selected?.name}{selectedDate && selectedSlot ? ` · ${UPCOMING_DATES.find(d => d.id === selectedDate)?.day} ${UPCOMING_DATES.find(d => d.id === selectedDate)?.num}, ${selectedSlot}` : " · Pick date & slot"}</Text>
          </View>
          <TouchableOpacity
            style={[styles.bookBtn, (!selectedSlot || !selectedDate || booked) && { opacity: 0.5 }]}
            disabled={!selectedSlot || !selectedDate || booked}
            onPress={handleBook}
          >
            <Text style={styles.bookBtnText}>{booked ? "Booking..." : "Book Now"}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  hero: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#B2DFD8", margin: 16, borderRadius: 20, padding: 20 },
  heroEmoji: { fontSize: 48 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  heroSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 16, color: "#1A1A1A", marginBottom: 12 },
  servicesGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  serviceCard: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    gap: 6,
    borderWidth: 1.5,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    position: "relative",
    overflow: "hidden",
  },
  serviceCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  popularBadge: { position: "absolute", top: 8, right: 8, backgroundColor: "#FF7043", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  popularText: { fontFamily: "Nunito_700Bold", fontSize: 9, color: "#FFFFFF" },
  serviceName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  servicePrice: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FF7043" },
  serviceDuration: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  dateCard: { alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: "#EEEEEE", gap: 2 },
  dateCardActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  dateDay: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", textTransform: "uppercase" },
  dateNum: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  dateMon: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  slotsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  slotBtn: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 12, borderWidth: 1.5, borderColor: "#EEEEEE", backgroundColor: "#FFFFFF" },
  slotBtnActive: { borderColor: "#FF7043", backgroundColor: "#FFF3F0" },
  slotText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  slotTextActive: { color: "#FF7043" },
  addonRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#EEEEEE" },
  addonLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  addonCheck: { width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, borderColor: "#BDBDBD", alignItems: "center", justifyContent: "center" },
  addonCheckActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  addonLabel: { fontFamily: "Nunito_600SemiBold", fontSize: 14, color: "#1A1A1A" },
  addonPrice: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  bookBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 8,
  },
  bookTotal: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  bookSub: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 2 },
  bookBtn: { backgroundColor: "#FF7043", borderRadius: 14, paddingHorizontal: 24, paddingVertical: 14 },
  bookBtnText: { fontFamily: "Nunito_700Bold", fontSize: 15, color: "#FFFFFF" },
});
