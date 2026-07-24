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
    // اینجا باید به درگاه پرداخت داخلی (مثل زرین‌پال) وصل بشی
    // چون پرداخت داخل‌برنامه‌ای گوگل/اپل به‌خاطر تحریم در ایران کار نمی‌کنه.
    // توضیح کامل در فایل README پروژه هست.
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
  menuLabel: { color: colors.text, fontSize: 13, flex: 1, textAlign: "right", marginHorizontal: 10 },
});
