import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./src/screens/HomeScreen";
import WorkoutsScreen from "./src/screens/WorkoutsScreen";
import ProgressScreen from "./src/screens/ProgressScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { colors } from "./src/theme/colors";

const Tab = createBottomTabNavigator();

const ICONS = {
  خانه: "home",
  تمرین‌ها: "barbell",
  پیشرفت: "stats-chart",
  پروفایل: "person",
};

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name={ICONS[route.name]} size={size} color={color} />
          ),
        })}
      >
        <Tab.Screen name="خانه" component={HomeScreen} />
        <Tab.Screen name="تمرین‌ها" component={WorkoutsScreen} />
        <Tab.Screen name="پیشرفت" component={ProgressScreen} />
        <Tab.Screen name="پروفایل" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
  
  export const colors = {
  bg: "#0F172A",
  card: "#1E293B",
  primary: "#22D3AA",
  primaryDark: "#0EA37F",
  accent: "#FB923C",
  text: "#F1F5F9",
  textMuted: "#94A3B8",
  danger: "#F87171",
  border: "#334155",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 14,
  lg: 22,
  full: 999,
};
}
export const WORKOUT_CATEGORIES = [
  {
    id: "cat1",
    title: "بدنسازی خانگی",
    icon: "barbell-outline",
    workouts: [
      { id: "w1", name: "تمرین فول‌بادی مبتدی", duration: 20, level: "مبتدی", calories: 150 },
      { id: "w2", name: "تقویت شکم و پهلو", duration: 15, level: "متوسط", calories: 110 },
      { id: "w3", name: "قدرتی پیشرفته بدون وسیله", duration: 30, level: "پیشرفته", calories: 260 },
    ],
  },
  {
    id: "cat2",
    title: "کاردیو و چربی‌سوزی",
    icon: "flame-outline",
    workouts: [
      { id: "w4", name: "HIIT سریع 15 دقیقه‌ای", duration: 15, level: "متوسط", calories: 200 },
      { id: "w5", name: "پیاده‌روی تند", duration: 30, level: "مبتدی", calories: 140 },
      { id: "w6", name: "طناب‌زنی چربی‌سوز", duration: 12, level: "پیشرفته", calories: 180 },
    ],
  },
  {
    id: "cat3",
    title: "یوگا و انعطاف",
    icon: "leaf-outline",
    workouts: [
      { id: "w7", name: "یوگای صبحگاهی", duration: 18, level: "مبتدی", calories: 60 },
      { id: "w8", name: "کشش کامل بدن", duration: 22, level: "متوسط", calories: 90 },
    ],
  },
];

export const DAILY_TIPS = [
  "امروز حداقل ۸ لیوان آب بنوش 💧",
  "قبل از تمرین حتماً بدنت رو گرم کن 🔥",
  "خواب کافی، نصف موفقیت در تناسب اندامه 😴",
  "هر قدم کوچیک، یه پیروزی بزرگه 💪",
];
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme/colors";

export default function WorkoutCard({ workout, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.iconWrap}>
        <Ionicons name="play" size={20} color={colors.bg} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{workout.name}</Text>
        <Text style={styles.meta}>
          {workout.duration} دقیقه · {workout.level} · {workout.calories} کالری
        </Text>
      </View>
      <Ionicons name="chevron-back" size={20} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconWrap: {
    width: 40,
    height: 40,
    
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    textAlign: "right",
    marginBottom: 4,
  },
  meta: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "right",
  },
});

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme/colors";

export default function StatCard({ icon, label, value, color }) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={22} color={color || colors.primary} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  value: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginTop: 6,
  },
  label: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
    textAlign: "center",
  },
});
import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import StatCard from "../components/StatCard";
import WorkoutCard from "../components/WorkoutCard";
import { WORKOUT_CATEGORIES, DAILY_TIPS } from "../data/workouts";
import { colors, spacing, radius } from "../theme/colors";

export default function HomeScreen({ navigation }) {
  const [tip, setTip] = useState(DAILY_TIPS[0]);

  useEffect(() => {
    const randomTip = DAILY_TIPS[Math.floor(Math.random() * DAILY_TIPS.length)];
    setTip(randomTip);
  }, []);

  const suggestedWorkouts = WORKOUT_CATEGORIES.flatMap((c) => c.workouts).slice(0, 3);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>سلام قهرمان 👋</Text>
            <Text style={styles.subGreeting}>امروز آماده‌ای که پیشرفت کنی؟</Text>
          </View>
          <View style={styles.logoCircle}>
            <Ionicons name="fitness" size={22} color={colors.bg} />
          </View>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={20} color={colors.accent} />
          <Text style={styles.tipText}>{tip}</Text>
        </View>
        
        <View style={styles.statsRow}>
          <StatCard icon="flame" label="کالری سوخته" value="320" color={colors.accent} />
          <StatCard icon="time" label="دقیقه تمرین" value="45" color={colors.primary} />
          <StatCard icon="water" label="لیوان آب" value="5/8" color="#38BDF8" />
        </View>

        <Text style={styles.sectionTitle}>پیشنهاد امروز برای تو</Text>
        {suggestedWorkouts.map((w) => (
          <WorkoutCard key={w.id} workout={w} onPress={() => {}} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: 40 },
  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.lg,
  },
  greeting: { color: colors.text, fontSize: 20, fontWeight: "700", textAlign: "right" },
  subGreeting: { color: colors.textMuted, fontSize: 13, textAlign: "right", marginTop: 4 },
  logoCircle: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  tipCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: colors.card,
    
backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  tipCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tipText: {
    color: colors.text,
    fontSize: 13,
    textAlign: "right",
    marginRight: spacing.sm,
    flex: 1,
  },
  statsRow: {
    flexDirection: "row-reverse",
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "right",
    marginBottom: spacing.sm,
  },
});
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import WorkoutCard from "../components/WorkoutCard";
import { WORKOUT_CATEGORIES } from "../data/workouts";
import { colors, spacing, radius } from "../theme/colors";

export default function WorkoutsScreen() {
  const [activeCategory, setActiveCategory] = useState(WORKOUT_CATEGORIES[0].id);

  const current = WORKOUT_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.pageTitle}>برنامه‌های تمرینی</Text>

      <ScrollView
        horizontal
        inverted
        showsHorizontalScrollIndicator={false}
        style={styles.tabsRow}
        contentContainerStyle={{ paddingHorizontal: spacing.lg }}
      >
        {WORKOUT_CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setActiveCategory(cat.id)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Ionicons
                name={cat.icon}
                size={16}
                color={active ? colors.bg : colors.textMuted}
              />
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{cat.title}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.list}>
        {current.workouts.map((w) => (
          <WorkoutCard key={w.id} workout={w} onPress={() => {}} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: spacing.lg },
  pageTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "right",
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  tabsRow: { flexGrow: 0, marginBottom: spacing.md },
  tab: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: radius.full,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: colors.border,
    },
  tabActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  tabText: { color: colors.textMuted, fontSize: 13, marginRight: 6 },
  tabTextActive: { color: colors.bg, fontWeight: "700" },
  list: { paddingHorizontal: spacing.lg, paddingBottom: 40 },
});
import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import StatCard from "../components/StatCard";
import { colors, spacing, radius } from "../theme/colors";

const WEEK_DATA = [
  { day: "ش", value: 40 },
  { day: "ی", value: 65 },
  { day: "د", value: 30 },
  { day: "س", value: 80 },
  { day: "چ", value: 55 },
  { day: "پ", value: 90 },
  { day: "ج", value: 20 },
];

export default function ProgressScreen() {
  const maxValue = Math.max(...WEEK_DATA.map((d) => d.value));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.pageTitle}>پیشرفت من</Text>

        <View style={styles.statsRow}>
          <StatCard icon="trophy" label="روز پیوسته" value="12" color={colors.accent} />
          <StatCard icon="barbell" label="تمرین کل" value="34" color={colors.primary} />
          <StatCard icon="flame" label="کالری هفته" value="2100" color="#F87171" />
        </View>

        <Text style={styles.sectionTitle}>فعالیت هفته اخیر</Text>
        <View style={styles.chartCard}>
          <View style={styles.barsRow}>
            {WEEK_DATA.map((d, i) => (
              <View key={i} style={styles.barCol}>
                <View
                <Text style={styles.sectionTitle}>فعالیت هفته اخیر</Text>
        <View style={styles.chartCard}>
          <View style={styles.barsRow}>
            {WEEK_DATA.map((d, i) => (
              <View key={i} style={styles.barCol}>
                <View
                  style={[
                    styles.bar,
                    { height: (d.value / maxValue) * 100, backgroundColor: colors.primary },
                  ]}
                />
                <Text style={styles.barLabel}>{d.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>دستاوردها</Text>
        <View style={styles.badgeRow}>
          {["🔥 ۷ روز پیاپی", "💪 اولین تمرین", "🏆 ۱۰۰۰ کالری"].map((b, i) => (
            <View key={i} style={styles.badge}>
              <Text style={styles.badgeText}>{b}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: 40 },
  pageTitle: { color: colors.text, fontSize: 20, fontWeight: "700", textAlign: "right", marginBottom: spacing.lg },
  statsRow: { flexDirection: "row-reverse", marginBottom: spacing.lg },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: "700", textAlign: "right", marginBottom: spacing.sm },
  chartCard: {
  backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  barsRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "flex-end", height: 120 },
  barCol: { alignItems: "center", flex: 1 },
  bar: { width: 14, borderRadius: 6, marginBottom: 6 },
  barLabel: { color: colors.textMuted, fontSize: 11 },
  badgeRow: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 8 },
  badge: {
    backgroundColor: colors.card,
    borderRadius: radius.full,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: { color: colors.text, fontSize: 12 },
});
import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, radius } from "../theme/colors";

const MENU_ITEMS = [
  { icon: "person-outline", label: "ویرایش پروفایل" },
  { icon: "notifications-outline", label: "اعلان‌ها" },
  { icon: "moon-outline", label: "حالت شب" },
  { icon: "help-circle-outline", label: "راهنما و پشتیبانی" },
];

export default function ProfileScreen() {
  const handleUpgrade = () => {
    Alert.alert("ارتقا به نسخه ویژه", "این بخش باید به درگاه پرداخت داخلی وصل بشه.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={32} color={colors.bg} />
          </View>
          <Text style={styles.name}>کاربر فیت‌یار</Text>
          <Text style={styles.email}>user@example.com</Text>
        </View>

        <TouchableOpacity style={styles.premiumCard} onPress={handleUpgrade} activeOpacity={0.85}>
          <Ionicons name="star" size={22} color={colors.bg} />
          <View style={{ flex: 1 }}>
            <Text style={styles.premiumTitle}>ارتقا به فیت‌یار ویژه</Text>
            <Text style={styles.premiumSub}>برنامه‌های اختصاصی + بدون تبلیغات</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity key={i} style={styles.menuRow}>
              <Ionicons name="chevron-back" size={16} color={colors.textMuted} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name={item.icon} size={20} color={colors.primary} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.lg, paddingBottom: 40 },
  profileHeader: { alignItems: "center", marginBottom: spacing.lg },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
  },
  name: { color: colors.text, fontSize: 17, fontWeight: "700" },
  email: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  premiumCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  premiumTitle: { color: colors.bg, fontWeight: "700", fontSize: 14, textAlign: "right" },
  premiumSub: { color: colors.bg, fontSize: 11, textAlign: "right", opacity: 0.8 },
  menuCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  menuRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuLabel: { color: colors.text, fontSize: 13, flex: 1, textAlign: "right",marginHorizontal
