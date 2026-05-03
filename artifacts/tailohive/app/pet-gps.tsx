import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const LOCATION_HISTORY = [
  { time: "Just now", place: "Home — Bandra West", lat: "19.0596°N", lng: "72.8295°E", type: "home" },
  { time: "2 hours ago", place: "Bandstand Promenade", lat: "19.0459°N", lng: "72.8293°E", type: "walk" },
  { time: "5 hours ago", place: "Home — Bandra West", lat: "19.0596°N", lng: "72.8295°E", type: "home" },
  { time: "Yesterday 6:00 PM", place: "Joggers Park, Bandra", lat: "19.0502°N", lng: "72.8362°E", type: "walk" },
];

const SAFE_ZONES = [
  { id: "sz1", name: "Home", radius: "100m", status: "active" },
  { id: "sz2", name: "Grandma's House", radius: "150m", status: "active" },
  { id: "sz3", name: "Dog Park", radius: "200m", status: "inactive" },
];

export default function PetGPSScreen() {
  const insets = useSafeAreaInsets();
  const [tracking, setTracking] = useState(true);
  const [alerts, setAlerts] = useState(true);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet GPS Tracker</Text>
        <View style={[styles.onlineDot, { backgroundColor: tracking ? "#4CAF50" : "#F44336" }]} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 12, paddingBottom: bottomPad }}>
        {/* Live location card */}
        <LinearGradient colors={["#263238", "#37474F"]} style={styles.liveCard} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <View style={styles.liveHeader}>
            <View style={styles.livePulse}>
              <View style={styles.liveDot} />
            </View>
            <Text style={styles.liveLabel}>Live Location · Bruno</Text>
          </View>

          {/* Map placeholder */}
          <View style={styles.mapPlaceholder}>
            <View style={styles.mapGrid} />
            <View style={styles.petMarker}>
              <Text style={{ fontSize: 28 }}>🐶</Text>
            </View>
            <View style={styles.safeZoneCircle} />
          </View>

          <View style={styles.locationInfo}>
            <Ionicons name="location" size={18} color="#4DB6AC" />
            <View>
              <Text style={styles.locationPlace}>Bandstand Promenade, Bandra</Text>
              <Text style={styles.locationCoords}>19.0459°N · 72.8293°E · Updated 30s ago</Text>
            </View>
          </View>

          <View style={styles.liveStats}>
            <View style={styles.liveStat}>
              <Ionicons name="speedometer-outline" size={16} color="#FFFFFF" />
              <Text style={styles.liveStatText}>Walking</Text>
            </View>
            <View style={styles.liveStat}>
              <Ionicons name="battery-half-outline" size={16} color="#FFFFFF" />
              <Text style={styles.liveStatText}>78% Battery</Text>
            </View>
            <View style={styles.liveStat}>
              <Ionicons name="wifi-outline" size={16} color="#FFFFFF" />
              <Text style={styles.liveStatText}>Strong Signal</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick actions */}
        <View style={styles.actionsGrid}>
          {[
            { icon: "navigate-outline", label: "Get Directions", color: "#FF7043" },
            { icon: "share-outline", label: "Share Location", color: "#4DB6AC" },
            { icon: "call-outline", label: "Alert Device", color: "#9C27B0" },
            { icon: "map-outline", label: "Route History", color: "#263238" },
          ].map((a) => (
            <TouchableOpacity key={a.label} style={styles.actionCard}>
              <View style={[styles.actionIcon, { backgroundColor: a.color + "18" }]}>
                <Ionicons name={a.icon as any} size={22} color={a.color} />
              </View>
              <Text style={styles.actionLabel}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Safe zones */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Safe Zones</Text>
            <TouchableOpacity style={styles.addBtn}>
              <Ionicons name="add-circle-outline" size={20} color="#FF7043" />
              <Text style={styles.addBtnText}>Add Zone</Text>
            </TouchableOpacity>
          </View>
          {SAFE_ZONES.map((zone) => (
            <View key={zone.id} style={styles.zoneRow}>
              <View style={[styles.zoneIcon, { backgroundColor: zone.status === "active" ? "#E8F5E9" : "#EEEEEE" }]}>
                <Ionicons name="shield-outline" size={18} color={zone.status === "active" ? "#4CAF50" : "#BDBDBD"} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.zoneName}>{zone.name}</Text>
                <Text style={styles.zoneRadius}>Radius: {zone.radius}</Text>
              </View>
              <TouchableOpacity style={[styles.zoneToggle, { backgroundColor: zone.status === "active" ? "#4CAF50" : "#BDBDBD" }]}>
                <View style={styles.zoneToggleThumb} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tracker Settings</Text>
          {[
            { label: "Real-time Tracking", value: tracking, onChange: setTracking },
            { label: "Exit Zone Alerts", value: alerts, onChange: setAlerts },
          ].map((s) => (
            <View key={s.label} style={styles.settingRow}>
              <Text style={styles.settingLabel}>{s.label}</Text>
              <TouchableOpacity
                style={[styles.toggle, s.value && styles.toggleActive]}
                onPress={() => s.onChange(!s.value)}
              >
                <View style={[styles.toggleThumb, s.value && styles.toggleThumbActive]} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Location history */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Location History</Text>
          {LOCATION_HISTORY.map((h, i) => (
            <View key={i} style={styles.historyRow}>
              <View style={[styles.historyIcon, { backgroundColor: h.type === "home" ? "#E3F2FD" : "#E8F5E9" }]}>
                <Ionicons name={h.type === "home" ? "home-outline" : "footsteps-outline"} size={16} color={h.type === "home" ? "#1976D2" : "#4CAF50"} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.historyPlace}>{h.place}</Text>
                <Text style={styles.historyTime}>{h.time}</Text>
              </View>
              <Text style={styles.historyCoords}>{h.lat}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  onlineDot: { width: 10, height: 10, borderRadius: 5 },
  liveCard: { borderRadius: 24, padding: 16, gap: 12 },
  liveHeader: { flexDirection: "row", alignItems: "center", gap: 10 },
  livePulse: { width: 16, height: 16, borderRadius: 8, backgroundColor: "rgba(76,175,80,0.3)", alignItems: "center", justifyContent: "center" },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#4CAF50" },
  liveLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  mapPlaceholder: { height: 160, backgroundColor: "rgba(255,255,255,0.1)", borderRadius: 16, alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" },
  mapGrid: { position: "absolute", width: "100%", height: "100%", opacity: 0.1, backgroundColor: "#4DB6AC" },
  petMarker: { zIndex: 2 },
  safeZoneCircle: { position: "absolute", width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: "#4DB6AC", borderStyle: "dashed", opacity: 0.5 },
  locationInfo: { flexDirection: "row", alignItems: "flex-start", gap: 8 },
  locationPlace: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  locationCoords: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  liveStats: { flexDirection: "row", justifyContent: "space-around", borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.1)", paddingTop: 12 },
  liveStat: { flexDirection: "row", alignItems: "center", gap: 5 },
  liveStatText: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#FFFFFF" },
  actionsGrid: { flexDirection: "row", gap: 10 },
  actionCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 14, padding: 12, alignItems: "center", gap: 6 },
  actionIcon: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#263238", textAlign: "center" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", marginBottom: 10 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  addBtnText: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  zoneRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  zoneIcon: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center" },
  zoneName: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  zoneRadius: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575" },
  zoneToggle: { width: 40, height: 22, borderRadius: 11, padding: 2, justifyContent: "center" },
  zoneToggleThumb: { width: 18, height: 18, borderRadius: 9, backgroundColor: "#FFFFFF", alignSelf: "flex-end" },
  settingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 12, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  settingLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  toggle: { width: 48, height: 26, borderRadius: 13, backgroundColor: "#EEEEEE", padding: 3 },
  toggleActive: { backgroundColor: "#FF7043" },
  toggleThumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: "#FFFFFF" },
  toggleThumbActive: { transform: [{ translateX: 22 }] },
  historyRow: { flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "#F5F5F5" },
  historyIcon: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  historyPlace: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  historyTime: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", marginTop: 1 },
  historyCoords: { fontFamily: "Nunito_400Regular", fontSize: 10, color: "#BDBDBD" },
});
