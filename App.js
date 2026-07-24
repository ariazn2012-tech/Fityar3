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
}
