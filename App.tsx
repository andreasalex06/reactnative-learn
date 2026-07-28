import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createBottomTabNavigator,
  BottomTabBarButtonProps,
} from "@react-navigation/bottom-tabs";

// Import Icon bawaan Expo
import { Ionicons } from "@expo/vector-icons";

// Import Screens & Types
import { MainScreen } from "./src/screens/HomeScreen";
import { DetailScreen } from "./src/screens/DetailScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { HomeStackParamList, MainTabParamList } from "./src/types/navigation";

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// 1. Stack Navigator Khusus Tab Home (Home -> Detail) + Transisi Page
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator
      screenOptions={{
        // ⚡ ANIMASI TRANSISI HIERARKI NATIVE (Mendorong dari kanan ke kiri)
        animation: "slide_from_right",
      }}
    >
      <HomeStack.Screen
        name="HomeScreen"
        component={MainScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="DetailScreen"
        component={DetailScreen}
        options={{
          title: "Project Detail",
          headerStyle: { backgroundColor: "#4F46E5" },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: { fontWeight: "bold" },
          headerShown: true,
        }}
      />
    </HomeStack.Navigator>
  );
}

// 2. Bottom Tab Navigator Utama
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            animation: "fade",
            headerShown: false,
            tabBarActiveTintColor: "#4F46E5",
            tabBarInactiveTintColor: "#94A3B8",

            // ⚡ Efek Touch / Feedback saat disentuh di Android & iOS
            tabBarButton: (props: BottomTabBarButtonProps) => (
              <TouchableOpacity {...(props as any)} activeOpacity={0.7} />
            ),

            // 📱 Styling Tab Bar Container (Modern Floating Look)
            tabBarStyle: {
              backgroundColor: "#FFFFFF",
              borderTopWidth: 0, // Hapus garis tegas default
              height: 64,
              paddingBottom: 10,
              paddingTop: 8,
              elevation: 12, // Shadow halus Android
              shadowColor: "#0F172A", // Shadow halus iOS
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.06,
              shadowRadius: 10,
            },

            // 🔤 Styling Teks Label Tab
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: "700",
              marginTop: 2,
            },

            // 🖼️ Styling Icon Dinamis dengan Soft Pill Highlight
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap = "home";

              if (route.name === "HomeTab") {
                iconName = focused ? "home" : "home-outline";
              } else if (route.name === "ProfileTab") {
                iconName = focused ? "person" : "person-outline";
              }

              return (
                <View
                  style={[styles.iconContainer, focused && styles.activeIconBg]}
                >
                  <Ionicons
                    name={iconName}
                    size={focused ? 22 : 20}
                    color={color}
                  />
                </View>
              );
            },
          })}
        >
          {/* Tab 1: Home Stack */}
          <Tab.Screen
            name="HomeTab"
            component={HomeStackNavigator}
            options={{ title: "Home" }}
          />

          {/* Tab 2: Profile */}
          <Tab.Screen
            name="ProfileTab"
            component={ProfileScreen}
            options={{ title: "Profile" }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 88,
    height: 32,
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  activeIconBg: {
    backgroundColor: "#EEF2FF",
  },
});
