import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const NOTIFS = [
  { id: "n1", type: "order" as const, title: "Order Shipped!", body: "Your order #TH-2024-001234 has been shipped.", is_read: false, created_at: "2 hours ago" },
  { id: "n2", type: "offer" as const, title: "Flash Sale Alert 🔥", body: "Up to 50% off on pet food! Ends in 4 hours.", is_read: false, created_at: "4 hours ago" },
  { id: "n3", type: "community" as const, title: "Priya liked your post", body: "Priya Sharma liked your photo of Max.", is_read: true, created_at: "Yesterday" },
  { id: "n4", type: "health" as const, title: "Vaccination Due", body: "Max's rabies vaccination is due in 7 days.", is_read: true, created_at: "2 days ago" },
  { id: "n5", type: "order" as const, title: "Order Delivered!", body: "Your order #TH-2024-001198 has been delivered.", is_read: true, created_at: "5 days ago" },
];

const TYPE_COLORS: Record<string, string> = {
  order: "#FF7043",
  offer: "#FF9800",
  community: "#B2DFD8",
  health: "#4CAF50",
  system: "#9E9E9E",
};

const TYPE_ICONS: Record<string, string> = {
  order: "bag",
  offer: "pricetag",
  community: "people",
  health: "medical",
  system: "information-circle",
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const [notifs, setNotifs] = useState(NOTIFS);
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);

  const markAllRead = () => setNotifs((n) => n.map((i) => ({ ...i, is_read: true })));

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity onPress={markAllRead}>
          <Text style={styles.markAll}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifs}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.notifItem, !item.is_read && styles.notifUnread]}
            activeOpacity={0.8}
            onPress={() => setNotifs((n) => n.map((i2) => i2.id === item.id ? { ...i2, is_read: true } : i2))}
          >
            {!item.is_read && <View style={styles.unreadBar} />}
            <View style={[styles.notifIcon, { backgroundColor: TYPE_COLORS[item.type] + "22" }]}>
              <Ionicons name={TYPE_ICONS[item.type] as any} size={20} color={TYPE_COLORS[item.type]} />
            </View>
            <View style={styles.notifContent}>
              <Text style={styles.notifTitle}>{item.title}</Text>
              <Text style={styles.notifBody}>{item.body}</Text>
              <Text style={styles.notifTime}>{item.created_at}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
    gap: 12,
  },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  markAll: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  list: { padding: 12, gap: 8 },
  notifItem: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    flexDirection: "row",
    padding: 12,
    gap: 12,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  notifUnread: { backgroundColor: "#FFF8F5" },
  unreadBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: "#FF7043",
    borderRadius: 2,
  },
  notifIcon: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
  notifContent: { flex: 1 },
  notifTitle: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  notifBody: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575", marginTop: 2, lineHeight: 18 },
  notifTime: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", marginTop: 4 },
});
