import "./global.css";
import { View, TouchableOpacity } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  createBottomTabNavigator,
  BottomTabBarButtonProps,
} from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";

import { MainScreen } from "./src/screens/HomeScreen";
import { DetailScreen } from "./src/screens/DetailScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { HomeStackParamList, MainTabParamList } from "./src/types/navigation";

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ animation: "slide_from_right" }}>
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
          headerStyle: { backgroundColor: "#FFFFFF" },
          headerTintColor: "#0F172A",
          headerTitleStyle: { fontWeight: "800", fontSize: 16 },
          headerShadowVisible: false,
          headerShown: true,
        }}
      />
    </HomeStack.Navigator>
  );
}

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
          <Tab.Screen
            name="HomeTab"
            component={HomeStackNavigator}
            options={{ title: "Home" }}
          />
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