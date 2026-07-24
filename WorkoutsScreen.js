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
