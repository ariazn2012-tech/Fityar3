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

        {/* کارت انگیزشی روزانه */}
        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={20} color={colors.accent} />
          <Text style={styles.tipText}>{tip}</Text>
        </View>

        {/* آمار سریع امروز */}
        <View style={styles.statsRow}>
          <StatCard icon="flame" label="کالری سوخته" value="320" color={colors.accent} />
          <StatCard icon="time" label="دقیقه تمرین" value="45" color={colors.primary} />
          <StatCard icon="water" label="لیوان آب" value="5/8" color="#38BDF8" />
        </View>

        {/* پیشنهاد امروز */}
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
