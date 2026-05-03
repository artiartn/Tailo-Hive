import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const EVENTS = [
  { id: "e1", title: "Mumbai Pet Parade 2026", type: "Outdoor", date: "May 15, 2026", time: "8:00 AM", location: "Carter Road, Bandra", attendees: 342, cover: "https://picsum.photos/seed/event1/400/200", fee: "Free", organizer: "TailoHive Community", tags: ["#PetParade", "#BringYourPet"] },
  { id: "e2", title: "Adoption Drive & Shelter Fair", type: "Adoption", date: "May 20, 2026", time: "10:00 AM", location: "Juhu Beach, Mumbai", attendees: 189, cover: "https://picsum.photos/seed/event2/400/200", fee: "Free", organizer: "Paw Rescue Mumbai", tags: ["#AdoptDontShop"] },
  { id: "e3", title: "Dog Training Workshop", type: "Workshop", date: "May 25, 2026", time: "9:00 AM", location: "Pet Zone, Andheri", attendees: 42, cover: "https://picsum.photos/seed/event3/400/200", fee: "₹499", organizer: "K9 Training Academy", tags: ["#DogTraining"] },
  { id: "e4", title: "Pet Photography Contest", type: "Contest", date: "Jun 1, 2026", time: "11:00 AM", location: "Online", attendees: 621, cover: "https://picsum.photos/seed/event4/400/200", fee: "₹99", organizer: "PawShots India", tags: ["#PetPhotography"] },
];

const EVENT_TYPES = ["All", "Outdoor", "Adoption", "Workshop", "Contest"];
const TYPE_COLORS: Record<string, string> = {
  Outdoor: "#FF7043",
  Adoption: "#4CAF50",
  Workshop: "#9C27B0",
  Contest: "#FFC107",
};

export default function CommunityEventsScreen() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState("All");
  const [rsvpd, setRsvpd] = useState<Set<string>>(new Set());
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 24;

  const toggleRsvp = (id: string) => {
    setRsvpd((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const filtered = filter === "All" ? EVENTS : EVENTS.filter((e) => e.type === filter);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Community Events</Text>
        <TouchableOpacity style={styles.createBtn}>
          <Ionicons name="add" size={20} color="#FF7043" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottomPad, gap: 14 }}
        ListHeaderComponent={
          <>
            {/* Hero banner */}
            <View style={styles.heroBanner}>
              <Text style={{ fontSize: 40 }}>🎉</Text>
              <View>
                <Text style={styles.heroTitle}>Upcoming Events</Text>
                <Text style={styles.heroSub}>Meetups, drives & workshops near you</Text>
              </View>
            </View>

            {/* Filter */}
            <FlatList
              horizontal
              data={EVENT_TYPES}
              keyExtractor={(i) => i}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.chip, filter === item && styles.chipActive]}
                  onPress={() => setFilter(item)}
                >
                  <Text style={[styles.chipText, filter === item && { color: "#FF7043" }]}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.eventCard}>
            <View style={styles.eventImageArea}>
              <Image source={{ uri: item.cover }} style={styles.eventImage} contentFit="cover" />
              <View style={[styles.typeBadge, { backgroundColor: TYPE_COLORS[item.type] ?? "#757575" }]}>
                <Text style={styles.typeBadgeText}>{item.type}</Text>
              </View>
              <View style={styles.feeBadge}>
                <Text style={styles.feeText}>{item.fee}</Text>
              </View>
            </View>

            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{item.title}</Text>

              <View style={styles.eventMeta}>
                <Ionicons name="calendar-outline" size={13} color="#757575" />
                <Text style={styles.eventMetaText}>{item.date} · {item.time}</Text>
              </View>
              <View style={styles.eventMeta}>
                <Ionicons name="location-outline" size={13} color="#757575" />
                <Text style={styles.eventMetaText}>{item.location}</Text>
              </View>
              <View style={styles.eventMeta}>
                <Ionicons name="people-outline" size={13} color="#757575" />
                <Text style={styles.eventMetaText}>{item.attendees} attending</Text>
              </View>

              <View style={styles.tagsRow}>
                {item.tags.map((t) => (
                  <Text key={t} style={styles.tag}>{t}</Text>
                ))}
              </View>

              <View style={styles.eventActions}>
                <View style={styles.organizerRow}>
                  <Text style={styles.organizerLabel}>By:</Text>
                  <Text style={styles.organizer}>{item.organizer}</Text>
                </View>
                <TouchableOpacity
                  style={[styles.rsvpBtn, rsvpd.has(item.id) && styles.rsvpBtnActive]}
                  onPress={() => toggleRsvp(item.id)}
                >
                  <Ionicons name={rsvpd.has(item.id) ? "checkmark-circle" : "calendar-outline"} size={16} color="#FFFFFF" />
                  <Text style={styles.rsvpText}>{rsvpd.has(item.id) ? "RSVP'd" : "RSVP"}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A", flex: 1 },
  createBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#FFF3F0", alignItems: "center", justifyContent: "center" },
  heroBanner: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#E0F2F1", borderRadius: 20, padding: 20, marginTop: 12 },
  heroTitle: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#263238" },
  heroSub: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#37474F", marginTop: 2 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  chipActive: { backgroundColor: "#FFF3F0", borderColor: "#FF7043" },
  chipText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#757575" },
  eventCard: { backgroundColor: "#FFFFFF", borderRadius: 20, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 8, elevation: 3 },
  eventImageArea: { position: "relative", height: 160 },
  eventImage: { width: "100%", height: "100%" },
  typeBadge: { position: "absolute", top: 12, left: 12, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  typeBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FFFFFF" },
  feeBadge: { position: "absolute", top: 12, right: 12, backgroundColor: "rgba(0,0,0,0.6)", borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5 },
  feeText: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FFFFFF" },
  eventInfo: { padding: 14, gap: 6 },
  eventTitle: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#1A1A1A" },
  eventMeta: { flexDirection: "row", alignItems: "center", gap: 5 },
  eventMetaText: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  tagsRow: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  tag: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#FF7043" },
  eventActions: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4 },
  organizerRow: { flexDirection: "row", gap: 4, alignItems: "center" },
  organizerLabel: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  organizer: { fontFamily: "Nunito_700Bold", fontSize: 12, color: "#263238" },
  rsvpBtn: { backgroundColor: "#FF7043", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 9, flexDirection: "row", alignItems: "center", gap: 5 },
  rsvpBtnActive: { backgroundColor: "#4CAF50" },
  rsvpText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FFFFFF" },
});
