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
