import "./global.css";
import React, { createContext, useState, useEffect, useMemo } from "react";
import { View, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createBottomTabNavigator,
  BottomTabBarButtonProps,
} from "@react-navigation/bottom-tabs";
import * as SecureStore from "expo-secure-store";
import { Ionicons } from "@expo/vector-icons";

// Import Halaman
import { LoginScreen } from "./src/screens/LoginScreen";
import { MainScreen } from "./src/screens/HomeScreen";
import { DetailScreen } from "./src/screens/DetailScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { QRScannerScreen } from "./src/screens/QRScannerScreen";

// Inisialisasi Navigator
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// DEKLARASI CONTEXT UNTUK DIAPLIKASIKAN KE LOGIN & PROFILE
export const AuthContext = createContext<any>(null);

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        animation: "fade",
        headerShown: false,
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: "#94A3B8",

        tabBarButton: (props: BottomTabBarButtonProps) => (
          <TouchableOpacity {...(props as any)} activeOpacity={0.7} />
        ),

        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 0,
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
          elevation: 12,
          shadowColor: "#0F172A",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.06,
          shadowRadius: 10,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "700",
          marginTop: 2,
        },

        tabBarIcon: ({ focused, color }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "HomeTab") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "QRTab") {
            iconName = focused ? "qr-code" : "qr-code-outline"; 
          } else if (route.name === "ProfileTab") {
            iconName = focused ? "person" : "person-outline";
          }

          return (
            <View
              className={`w-14 h-10 rounded-lg items-center justify-center ${
                focused ? "bg-indigo-50" : "bg-transparent"
              }`}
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
      {/* 1. Tab Home */}
      <Tab.Screen
        name="HomeTab"
        component={MainScreen as any}
        options={{ title: "Home" }}
      />

      {/* 2. Tab QR Scanner Baru */}
      <Tab.Screen
        name="QRTab"
        component={QRScannerScreen as any}
        options={{ title: "Scan QR" }}
      />

      {/* 3. Tab Profile */}
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen as any}
        options={{ title: "Profile" }}
      />
    </Tab.Navigator>
  );
}

// ROOT APP
export default function App() {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Cek Token saat pertama aplikasi dibuka
  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await SecureStore.getItemAsync("userToken");
        setUserToken(token);
      } catch (error) {
        console.error("Failed to fetch token: ", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, []);

  // Fungsi Auth yang dapat dipanggil di LoginScreen / ProfileScreen
  const authContext = useMemo(
    () => ({
      signIn: async (token: string) => {
        await SecureStore.setItemAsync("userToken", token);
        setUserToken(token);
      },
      signOut: async () => {
        await SecureStore.deleteItemAsync("userToken");
        setUserToken(null);
      },
    }),
    []
  );

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthContext.Provider value={authContext}>
        <NavigationContainer>
          <Stack.Navigator>
            {userToken == null ? (
              <Stack.Screen
                name="Login"
                component={LoginScreen as any}
                options={{ headerShown: false }}
              />
            ) : (
              <>
                <Stack.Screen
                  name="MainApp"
                  component={BottomTabs}
                  options={{ headerShown: false }}
                />

                <Stack.Screen
                  name="Detail"
                  component={DetailScreen as any}
                  options={{
                    title: "Project Detail",
                    headerStyle: {
                      backgroundColor: "#FFFFFF",
                    },
                    headerTintColor: "#0F172A",
                    headerTitleStyle: {
                      fontWeight: "bold",
                    },
                    headerShown: true,
                  }}
                />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </AuthContext.Provider>
    </SafeAreaProvider>
  );
}