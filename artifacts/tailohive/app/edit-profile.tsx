import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import { Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { MOCK_USER } from "@/data/mockData";

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const displayUser = user ?? MOCK_USER;
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const [name, setName] = useState(displayUser.name ?? "");
  const [handle, setHandle] = useState(displayUser.handle ?? "");
  const [phone, setPhone] = useState(displayUser.phone ?? "");
  const [email, setEmail] = useState(displayUser.email ?? "");
  const [bio, setBio] = useState("Pet parent to Bruno & Whiskers 🐶🐱");
  const [city, setCity] = useState(displayUser.city ?? "");
  const [saved, setSaved] = useState(false);

  if (saved) {
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <TouchableOpacity onPress={() => setSaved(true)} style={styles.saveBtn}>
          <Text style={styles.saveBtnText}>{saved ? "Saved ✓" : "Save"}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: bottomPad }}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarOuter}>
            {displayUser.avatar_url ? (
              <Image source={{ uri: displayUser.avatar_url }} style={styles.avatarImg} contentFit="cover" />
            ) : (
              <View style={[styles.avatarImg, { backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center" }]}>
                <Text style={{ color: "#FFFFFF", fontFamily: "Fraunces_700Bold", fontSize: 36 }}>{name?.[0] ?? "U"}</Text>
              </View>
            )}
            <TouchableOpacity style={styles.cameraBadge}>
              <Ionicons name="camera-outline" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.changePhotoText}>Tap to change photo</Text>
        </View>

        {/* Form */}
        <View style={styles.formCard}>
          {[
            { label: "Full Name", value: name, onChange: setName, placeholder: "Your full name" },
            { label: "Username", value: handle, onChange: setHandle, placeholder: "@username", prefix: "@" },
            { label: "Email", value: email, onChange: setEmail, placeholder: "your@email.com" },
            { label: "Phone Number", value: phone, onChange: setPhone, placeholder: "+91 XXXXXXXXXX" },
            { label: "City", value: city, onChange: setCity, placeholder: "Your city" },
          ].map((field) => (
            <View key={field.label} style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>{field.label}</Text>
              <View style={styles.inputWrapper}>
                {field.prefix && <Text style={styles.inputPrefix}>{field.prefix}</Text>}
                <TextInput
                  style={[styles.input, field.prefix && { paddingLeft: 4 }]}
                  value={field.value}
                  onChangeText={field.onChange}
                  placeholder={field.placeholder}
                  placeholderTextColor="#BDBDBD"
                />
              </View>
            </View>
          ))}

          {/* Bio */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Bio</Text>
            <TextInput
              style={[styles.input, styles.bioInput]}
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about you and your pets..."
              placeholderTextColor="#BDBDBD"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
            <Text style={styles.charCount}>{bio.length}/150</Text>
          </View>
        </View>

        {/* Social links */}
        <View style={styles.formCard}>
          <Text style={styles.formCardTitle}>Social Links</Text>
          {[
            { icon: "logo-instagram", label: "Instagram", placeholder: "@yourhandle" },
            { icon: "logo-youtube", label: "YouTube", placeholder: "Channel name" },
          ].map((s) => (
            <View key={s.label} style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>{s.label}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name={s.icon as any} size={18} color="#757575" style={{ marginRight: 8 }} />
                <TextInput
                  style={[styles.input, { flex: 1, borderWidth: 0, padding: 0 }]}
                  placeholder={s.placeholder}
                  placeholderTextColor="#BDBDBD"
                  returnKeyType="done"
                />
              </View>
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
  saveBtn: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 7 },
  saveBtnText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#FFFFFF" },
  avatarSection: { alignItems: "center", gap: 8 },
  avatarOuter: { width: 96, height: 96, borderRadius: 48, position: "relative", overflow: "visible" },
  avatarImg: { width: 96, height: 96, borderRadius: 48 },
  cameraBadge: { position: "absolute", bottom: 0, right: 0, width: 30, height: 30, borderRadius: 15, backgroundColor: "#FF7043", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#FFFFFF" },
  changePhotoText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#FF7043" },
  formCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 0 },
  formCardTitle: { fontFamily: "Nunito_800ExtraBold", fontSize: 15, color: "#1A1A1A", marginBottom: 12 },
  fieldGroup: { marginBottom: 14 },
  fieldLabel: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#263238", marginBottom: 6 },
  inputWrapper: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#EEEEEE", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 12, backgroundColor: "#FAFAFA" },
  inputPrefix: { fontFamily: "Nunito_600SemiBold", fontSize: 15, color: "#757575", marginRight: 2 },
  input: { fontFamily: "Nunito_400Regular", fontSize: 15, color: "#1A1A1A", flex: 1 },
  bioInput: { height: 80, textAlignVertical: "top", paddingTop: 0 },
  charCount: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD", textAlign: "right", marginTop: 4 },
});
