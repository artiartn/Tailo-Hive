import { Image } from "expo-image";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { MOCK_ARTICLES, MOCK_BREEDS } from "@/data/mockData";

const TABS = ["Articles", "Breeds", "FAQs"];
const CATEGORIES = ["All", "Health", "Nutrition", "Training", "Grooming", "Behaviour"];

export default function LearnScreen() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const topPad = insets.top + (Platform.OS === "web" ? 67 : 0);
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom + 16;

  const filteredArticles = activeCategory === "All"
    ? MOCK_ARTICLES
    : MOCK_ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#263238" />
        </TouchableOpacity>
        <Text style={styles.title}>Pet Academy</Text>
        <Ionicons name="search-outline" size={22} color="#263238" />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tab, activeTab === i && styles.tabActive]} onPress={() => setActiveTab(i)}>
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{t}</Text>
            {activeTab === i && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {activeTab === 0 && (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
          {/* Featured */}
          <View style={styles.featuredCard}>
            <Image source={{ uri: MOCK_ARTICLES[0].cover_url }} style={styles.featuredImg} contentFit="cover" />
            <View style={styles.featuredOverlay} />
            <View style={styles.featuredContent}>
              <View style={styles.expertBadge}>
                <Text style={styles.expertText}>🩺 Expert Article</Text>
              </View>
              <Text style={styles.featuredTitle}>{MOCK_ARTICLES[0].title}</Text>
              <Text style={styles.featuredMeta}>{MOCK_ARTICLES[0].author_name} · {MOCK_ARTICLES[0].read_time_mins} min read</Text>
            </View>
          </View>

          {/* Category chips */}
          <FlatList
            data={CATEGORIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catRow}
            keyExtractor={(i) => i}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.catChip, activeCategory === item && styles.catChipActive]}
                onPress={() => setActiveCategory(item)}
              >
                <Text style={[styles.catChipText, activeCategory === item && styles.catChipTextActive]}>{item}</Text>
              </TouchableOpacity>
            )}
          />

          {/* Articles */}
          <View style={styles.articlesList}>
            {filteredArticles.map((a) => (
              <TouchableOpacity key={a.id} style={styles.articleCard} activeOpacity={0.88}>
                <Image source={{ uri: a.cover_url }} style={styles.articleImg} contentFit="cover" />
                <View style={styles.articleInfo}>
                  <View style={styles.articleMeta}>
                    <View style={[styles.catBadge, { backgroundColor: "#E0F2F1" }]}>
                      <Text style={styles.catBadgeText}>{a.category}</Text>
                    </View>
                    {a.is_expert && <Ionicons name="shield-checkmark" size={14} color="#4DB6AC" />}
                  </View>
                  <Text style={styles.articleTitle} numberOfLines={2}>{a.title}</Text>
                  <View style={styles.authorRow}>
                    <Image source={{ uri: a.author_avatar }} style={styles.authorAvatar} contentFit="cover" />
                    <Text style={styles.authorName}>{a.author_name}</Text>
                    <Text style={styles.readTime}>{a.read_time_mins} min</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}

      {activeTab === 1 && (
        <FlatList
          data={MOCK_BREEDS}
          keyExtractor={(i) => i.id}
          contentContainerStyle={[styles.breedsList, { paddingBottom: bottomPad }]}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.breedCard} activeOpacity={0.88}>
              <Image source={{ uri: item.image_url }} style={styles.breedImg} contentFit="cover" />
              <View style={styles.breedInfo}>
                <Text style={styles.breedName}>{item.name}</Text>
                <Text style={styles.breedOrigin}>🌍 {item.origin}</Text>
                <View style={styles.breedStats}>
                  <View style={styles.breedStat}>
                    <Text style={styles.breedStatLabel}>Weight</Text>
                    <Text style={styles.breedStatValue}>{item.weight_range}</Text>
                  </View>
                  <View style={styles.breedStat}>
                    <Text style={styles.breedStatLabel}>Lifespan</Text>
                    <Text style={styles.breedStatValue}>{item.lifespan}</Text>
                  </View>
                  <View style={styles.breedStat}>
                    <Text style={styles.breedStatLabel}>Energy</Text>
                    <Text style={styles.breedStatValue}>{item.energy_level}</Text>
                  </View>
                </View>
                <View style={styles.tempRow}>
                  {item.temperament.slice(0, 3).map((t) => (
                    <View key={t} style={styles.tempBadge}>
                      <Text style={styles.tempText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {activeTab === 2 && (
        <ScrollView contentContainerStyle={[styles.faqList, { paddingBottom: bottomPad }]} showsVerticalScrollIndicator={false}>
          {[
            { q: "How often should I feed my dog?", a: "Adult dogs should be fed twice a day. Puppies need 3-4 smaller meals daily." },
            { q: "When should I take my cat to the vet?", a: "Annual checkups are recommended. Seek immediate care if lethargy, vomiting, or not eating for 24+ hours." },
            { q: "How do I introduce a new pet to the family?", a: "Gradually introduce pets in a neutral space. Keep initial meetings short and supervised." },
            { q: "What vaccinations does my puppy need?", a: "Core vaccines include Distemper, Parvovirus, Adenovirus, and Rabies. Consult your vet for schedule." },
            { q: "How can I tell if my pet is overweight?", a: "You should be able to feel but not see their ribs. Consult your vet for ideal weight range." },
          ].map((faq, i) => (
            <View key={i} style={styles.faqCard}>
              <Text style={styles.faqQ}>Q: {faq.q}</Text>
              <Text style={styles.faqA}>{faq.a}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingBottom: 12, backgroundColor: "#FFFFFF", gap: 12 },
  title: { fontFamily: "Fraunces_700Bold", fontSize: 22, color: "#1A1A1A", flex: 1 },
  tabs: { flexDirection: "row", backgroundColor: "#FFFFFF", borderBottomWidth: 1, borderBottomColor: "#EEEEEE" },
  tab: { flex: 1, paddingVertical: 12, alignItems: "center", position: "relative" },
  tabActive: {},
  tabText: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#757575" },
  tabTextActive: { color: "#FF7043" },
  tabIndicator: { position: "absolute", bottom: 0, left: 16, right: 16, height: 2.5, backgroundColor: "#FF7043", borderRadius: 2 },
  featuredCard: { margin: 16, height: 200, borderRadius: 20, overflow: "hidden", position: "relative" },
  featuredImg: { position: "absolute", width: "100%", height: "100%" },
  featuredOverlay: { position: "absolute", bottom: 0, left: 0, right: 0, height: 150, backgroundColor: "rgba(38,50,56,0.6)" },
  featuredContent: { position: "absolute", bottom: 16, left: 16, right: 16 },
  expertBadge: { backgroundColor: "#FF7043", borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, alignSelf: "flex-start", marginBottom: 6 },
  expertText: { fontFamily: "Nunito_700Bold", fontSize: 11, color: "#FFFFFF" },
  featuredTitle: { fontFamily: "Fraunces_700Bold", fontSize: 18, color: "#FFFFFF", lineHeight: 24 },
  featuredMeta: { fontFamily: "Nunito_400Regular", fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 4 },
  catRow: { paddingHorizontal: 16, gap: 8, paddingVertical: 4 },
  catChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#EEEEEE" },
  catChipActive: { backgroundColor: "#FF7043", borderColor: "#FF7043" },
  catChipText: { fontFamily: "Nunito_600SemiBold", fontSize: 13, color: "#757575" },
  catChipTextActive: { color: "#FFFFFF" },
  articlesList: { padding: 16, gap: 12 },
  articleCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", flexDirection: "row", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  articleImg: { width: 100, height: 100 },
  articleInfo: { flex: 1, padding: 10, gap: 4 },
  articleMeta: { flexDirection: "row", alignItems: "center", gap: 6 },
  catBadge: { borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3 },
  catBadgeText: { fontFamily: "Nunito_700Bold", fontSize: 10, color: "#4DB6AC" },
  articleTitle: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A", lineHeight: 18 },
  authorRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  authorAvatar: { width: 20, height: 20, borderRadius: 10 },
  authorName: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#757575", flex: 1 },
  readTime: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#BDBDBD" },
  breedsList: { padding: 16, gap: 12 },
  breedCard: { backgroundColor: "#FFFFFF", borderRadius: 16, overflow: "hidden", shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  breedImg: { width: "100%", height: 160 },
  breedInfo: { padding: 14, gap: 8 },
  breedName: { fontFamily: "Fraunces_700Bold", fontSize: 20, color: "#1A1A1A" },
  breedOrigin: { fontFamily: "Nunito_400Regular", fontSize: 13, color: "#757575" },
  breedStats: { flexDirection: "row", gap: 0 },
  breedStat: { flex: 1, gap: 2 },
  breedStatLabel: { fontFamily: "Nunito_400Regular", fontSize: 11, color: "#757575" },
  breedStatValue: { fontFamily: "Nunito_700Bold", fontSize: 13, color: "#1A1A1A" },
  tempRow: { flexDirection: "row", gap: 6 },
  tempBadge: { backgroundColor: "#FFF3F0", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  tempText: { fontFamily: "Nunito_600SemiBold", fontSize: 11, color: "#FF7043" },
  faqList: { padding: 16, gap: 12 },
  faqCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 14, gap: 8 },
  faqQ: { fontFamily: "Nunito_700Bold", fontSize: 14, color: "#263238" },
  faqA: { fontFamily: "Nunito_400Regular", fontSize: 14, color: "#757575", lineHeight: 22 },
});
