import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { MOCK_PETS } from "@/data/mockData";

interface MenuItemProps {
  icon: string;
  label: string;
  subtitle?: string;
  iconBg?: string;
  badge?: number;
  danger?: boolean;
  onPress?: () => void;
}

function MenuItem({ icon, label, subtitle, iconBg = "#F5F5F5", badge, danger, onPress }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.menuIconBg, { backgroundColor: iconBg }]}>
        <Ionicons name={icon as any} size={18} color={danger ? "#F44336" : "#FF7043"} />
      </View>
      <View style={styles.menuText}>
        <Text style={[styles.menuLabel, danger && { color: "#F44336" }]}>{label}</Text>
        {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
      </View>
      {badge !== undefined && (
        <View style={styles.menuBadge}>
          <Text style={styles.menuBadgeText}>{badge}</Text>
        </View>
      )}
      {!danger && <Ionicons name="chevron-forward" size={14} color="#BDBDBD" />}
    </TouchableOpacity>
  );
}

function MenuSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.menuSection}>
      <Text style={styles.menuSectionTitle}>{title}</Text>
      <View style={styles.menuCard}>{children}</View>
    </View>
  );
}

const MOCK_USER_DISPLAY = {
  name: "Rahul Sharma",
  handle: "@rahulsharma",
  avatar_url: "https://picsum.photos/seed/user1/200/200",
  city: "Mumbai",
  orders_count: 12,
  tail_points: 2850,
  posts_count: 47,
  tier: "Gold",
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 80 : insets.bottom + 80;

  const displayUser = { ...MOCK_USER_DISPLAY, ...(user ?? {}) };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/(auth)/login" as any);
        },
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.screen}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: bottomPad }}
    >
      {/* Profile card */}
      <View style={[styles.topCard, { paddingTop: topPad + 16 }]}>
        <View style={styles.avatarRow}>
          <View style={styles.avatarOuter}>
            {displayUser.avatar_url ? (
              <Image source={{ uri: displayUser.avatar_url }} style={styles.avatarImg} contentFit="cover" />
            ) : (
              <View style={[styles.avatarImg, { backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" }]}>
                <Text style={{ fontFamily: "Fraunces_700Bold", fontSize: 28, color: "#FFFFFF" }}>
                  {displayUser.name?.[0] ?? "U"}
                </Text>
              </View>
            )}
            <TouchableOpacity style={styles.editBadge} onPress={() => router.push("/edit-profile" as any)}>
              <Ionicons name="pencil" size={11} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.name}>{displayUser.name}</Text>
        <Text style={styles.handle}>{displayUser.handle ?? "@user"}</Text>
        {displayUser.city && (
          <View style={styles.cityRow}>
            <Ionicons name="location-outline" size={12} color="#757575" />
            <Text style={styles.city}>{displayUser.city}</Text>
          </View>
        )}

        {/* Pet pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.petsRow}>
          {MOCK_PETS.map((pet) => (
            <TouchableOpacity key={pet.id} style={styles.petPill} activeOpacity={0.8} onPress={() => router.push("/pets" as any)}>
              <Text style={styles.petPillEmoji}>{pet.species === "dog" ? "🐶" : "🐱"}</Text>
              <Text style={styles.petPillName}>{pet.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: "Orders", value: displayUser.orders_count ?? 12 },
            { label: "TailPoints", value: displayUser.tail_points ?? 2850 },
            { label: "Posts", value: displayUser.posts_count ?? 47 },
          ].map((s, i) => (
            <View key={s.label} style={[styles.statCell, i > 0 && styles.statDivider]}>
              <Text style={styles.statValue}>{s.value.toLocaleString()}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.editProfileBtn} activeOpacity={0.85} onPress={() => router.push("/edit-profile" as any)}>
          <Text style={styles.editProfileText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Menu sections */}
      <MenuSection title="Shopping">
        <MenuItem icon="receipt-outline" label="My Orders" subtitle="Track, return or buy again" iconBg="#FFF3F0" badge={1} onPress={() => router.push("/orders" as any)} />
        <MenuItem icon="heart-outline" label="Wishlist" subtitle="Saved items" iconBg="#FFF3F0" onPress={() => router.push("/wishlist" as any)} />
        <MenuItem icon="pricetag-outline" label="Coupons & Offers" subtitle="Available discounts" iconBg="#FFF3F0" badge={3} onPress={() => router.push("/coupons" as any)} />
        <MenuItem icon="bag-outline" label="Cart" subtitle={`${itemCount} items`} iconBg="#FFF3F0" onPress={() => router.push("/cart" as any)} />
        <MenuItem icon="refresh-outline" label="Buy Again" subtitle="Reorder favourites" iconBg="#FFF3F0" onPress={() => router.push("/orders" as any)} />
      </MenuSection>

      <MenuSection title="My Pets">
        <MenuItem icon="paw-outline" label="Pet Profiles" subtitle="Manage your pets" iconBg="#E0F2F1" onPress={() => router.push("/pets" as any)} />
        <MenuItem icon="medkit-outline" label="Vaccination Records" subtitle="Health timeline" iconBg="#E0F2F1" onPress={() => router.push("/vaccine-tracker" as any)} />
      </MenuSection>

      <MenuSection title="Services">
        <MenuItem icon="calendar-outline" label="My Bookings" subtitle="Grooming, vet & more" iconBg="#E0F2F1" onPress={() => router.push("/bookings" as any)} />
        <MenuItem icon="star-outline" label="TailPoints" subtitle={`${(displayUser.tail_points ?? 2850).toLocaleString()} pts — ${displayUser.tier ?? "Gold"} tier`} iconBg="#FFF3F0" onPress={() => router.push("/tailpoints" as any)} />
      </MenuSection>

      <MenuSection title="Community">
        <MenuItem icon="grid-outline" label="My Posts" subtitle="Photos, questions & reviews" iconBg="#E0F2F1" onPress={() => router.push("/my-posts" as any)} />
        <MenuItem icon="bookmark-outline" label="Saved Posts" subtitle="Bookmarked content" iconBg="#E0F2F1" onPress={() => router.push("/saved-posts" as any)} />
      </MenuSection>

      <MenuSection title="Account">
        <MenuItem icon="location-outline" label="Saved Addresses" iconBg="#F5F5F5" onPress={() => router.push("/address" as any)} />
        <MenuItem icon="wallet-outline" label="TailoHive Wallet" subtitle="₹849 available" iconBg="#F5F5F5" onPress={() => router.push("/wallet" as any)} />
        <MenuItem icon="notifications-outline" label="Notifications" iconBg="#F5F5F5" onPress={() => router.push("/notifications" as any)} />
        <MenuItem icon="people-outline" label="Refer & Earn" subtitle="Give ₹100, Get ₹100" iconBg="#F5F5F5" onPress={() => router.push("/refer" as any)} />
      </MenuSection>

      <MenuSection title="Services">
        <MenuItem icon="home-outline" label="Pet Boarding" subtitle="Safe stays for your pet" iconBg="#E0F2F1" onPress={() => router.push("/boarding" as any)} />
        <MenuItem icon="footsteps-outline" label="Dog Walking" subtitle="GPS-tracked walks" iconBg="#E0F2F1" onPress={() => router.push("/dog-walking" as any)} />
        <MenuItem icon="cut-outline" label="Grooming" subtitle="Book a groomer" iconBg="#E0F2F1" onPress={() => router.push("/grooming" as any)} />
        <MenuItem icon="medical-outline" label="Vet Consult" subtitle="Talk to a vet" iconBg="#E0F2F1" onPress={() => router.push("/vet-consult" as any)} />
      </MenuSection>

      <MenuSection title="App">
        <MenuItem icon="chatbubble-ellipses-outline" label="Chat with Bobu" subtitle="AI pet assistant" iconBg="#FFF3F0" onPress={() => router.push("/bobu-chat" as any)} />
        <MenuItem icon="help-circle-outline" label="Help & Support" iconBg="#F5F5F5" onPress={() => router.push("/help" as any)} />
        <MenuItem icon="settings-outline" label="App Settings" iconBg="#F5F5F5" onPress={() => router.push("/settings" as any)} />
      </MenuSection>

      <View style={styles.menuSection}>
        <View style={styles.menuCard}>
          <MenuItem
            icon="log-out-outline"
            label="Logout"
            iconBg="#FEE2E2"
            danger
            onPress={handleLogout}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  topCard: { backgroundColor: "#FFFFFF", alignItems: "center", paddingHorizontal: 20, paddingBottom: 20, marginBottom: 8 },
  avatarRow: { marginBottom: 12 },
  avatarOuter: { width: 82, height: 82, borderRadius: 41, borderWidth: 3, borderColor: "#FF7043", position: "relative", overflow: "visible" },
  avatarImg: { width: "100%", height: "100%", borderRadius: 38 },
  editBadge: { position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderRadius: 12, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#FFFFFF" },
  name: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A" },
  handle: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", marginTop: 2 },
  cityRow: { flexDirection: "row", alignItems: "center", gap: 3, marginTop: 4 },
  city: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  petsRow: { paddingVertical: 12, gap: 8 },
  petPill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#FFF3F0", borderRadius: 14, paddingHorizontal: 10, paddingVertical: 5 },
  petPillEmoji: { fontSize: 14 },
  petPillName: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#FF7043" },
  statsRow: { flexDirection: "row", width: "100%", marginBottom: 14 },
  statCell: { flex: 1, alignItems: "center" },
  statDivider: { borderLeftWidth: 1, borderLeftColor: "#EEEEEE" },
  statValue: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  statLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575", textTransform: "uppercase", letterSpacing: 0.5, marginTop: 2 },
  editProfileBtn: { borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 24 },
  editProfileText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  menuSection: { paddingHorizontal: 16, marginTop: 12 },
  menuSectionTitle: { fontFamily: "Nunito_600SemiBold", fontSize: 12, color: "#757575", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 8, marginLeft: 4 },
  menuCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 1 },
  menuItem: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 13, gap: 12, borderBottomWidth: 1, borderBottomColor: "#F5F5F5" },
  menuIconBg: { width: 36, height: 36, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  menuText: { flex: 1 },
  menuLabel: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#1A1A1A" },
  menuSubtitle: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "#757575", marginTop: 1 },
  menuBadge: { backgroundColor: "#FF7043", borderRadius: 10, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", paddingHorizontal: 5 },
  menuBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FFFFFF" },
});
