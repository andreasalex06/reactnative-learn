import React, { useContext } from "react"; // 👈 1. Ditambahkan useContext
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { MainTabParamList } from "../types/navigation";

import { AuthContext } from "../../App"; // 👈 2. Ditambahkan import AuthContext

type ProfileScreenProps = BottomTabScreenProps<MainTabParamList, "ProfileTab">;

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { signOut } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Logout",
      "Apakah Anda yakin ingin keluar dari akun ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Keluar",
          style: "destructive",
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              console.error("Error logging out: ", error);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={["top"]}>
      {/* Header Bar */}
      <View className="px-5 py-3.5 bg-white border-b border-slate-100 items-center">
        <Text className="text-base font-extrabold text-slate-900 tracking-tight">
          Account Profile
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="p-5">
        {/* PREMIUM ATM / DEV PASSPORT CARD */}
        <View className="w-full h-56 bg-slate-900 rounded-3xl p-5 justify-between mb-6 border border-slate-800 shadow-xl shadow-slate-900/40 relative overflow-hidden">
          {/* Subtle Background Accent Orbs */}
          <View className="absolute -top-10 -right-10 w-36 h-36 bg-indigo-600/20 rounded-full blur-2xl" />
          <View className="absolute -bottom-10 -left-10 w-36 h-36 bg-violet-600/20 rounded-full blur-2xl" />

          {/* Card Top Row: Brand & Wireless Icon */}
          <View className="flex-row justify-between items-center z-10">
            <View className="flex-row items-center gap-1.5">
              <View className="w-2 h-2 rounded-full bg-emerald-400" />
              <Text className="text-slate-300 text-[11px] font-black tracking-[2px]">
                DEV BLACK CARD
              </Text>
            </View>
            <Ionicons
              name="wifi-outline"
              size={20}
              color="#94A3B8"
              style={{ transform: [{ rotate: "90deg" }] }}
            />
          </View>

          {/* Card Middle Row: Chip & Avatar Profile */}
          <View className="flex-row justify-between items-center my-1 z-10">
            {/* Gold Metallic EMV Chip */}
            <View className="w-11 h-8 bg-amber-400 rounded-md justify-center px-1 border border-amber-500 shadow-inner">
              <View className="h-[1px] bg-amber-700 w-full mb-1" />
              <View className="h-[1px] bg-amber-700 w-full" />
            </View>

            {/* Profile Avatar */}
            <View className="relative">
              <Image
                source={{
                  uri: "https://instagram.fcgk4-5.fna.fbcdn.net/v/t51.82787-19/655155215_18125208265570291_3506449532499162179_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fcgk4-5.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2gHCgPh5q0QCCoYmGbYCUWFxj5bnM-kA71iQHfi1L407ZpIbYvnfWOG3ul4yXGebo6xr70Gwo1VnWKrPy5mNFfGY&_nc_ohc=Qq2xiPbHVAEQ7kNvwEiV_e3&_nc_gid=9uQ0nACyf8h9l0qmEFgNKQ&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_AQAP48id4tGAK1__io_D7AoQ2Ltk6werovo6KCYChBZESQ&oe=6A6D3D55&_nc_sid=7a9f4b",
                }}
                className="w-14 h-14 rounded-2xl border-2 border-indigo-500"
              />
              <View className="absolute -bottom-1 -right-1 bg-indigo-600 w-4 h-4 rounded-full items-center justify-center border border-white">
                <Ionicons name="checkmark" size={8} color="#FFFFFF" />
              </View>
            </View>
          </View>

          {/* Card Number / ID */}
          <Text className="text-white text-lg font-bold tracking-[3px] my-0.5 z-10">
            089 9999 9367
          </Text>

          {/* Card Bottom Row: Holder Name & Details */}
          <View className="flex-row justify-between items-end z-10">
            <View>
              <Text className="text-slate-400 text-[8px] font-bold tracking-widest uppercase mb-0.5">
                CARD HOLDER
              </Text>
              <Text className="text-white text-xs font-black tracking-wider uppercase">
                ANDRE JAVASCRIPT
              </Text>
            </View>

            <View className="items-end">
              <Text className="text-slate-400 text-[8px] font-bold tracking-widest uppercase mb-0.5">
                ROLE
              </Text>
              <Text className="text-indigo-400 text-xs font-bold uppercase">
                FULL STACK DEV
              </Text>
            </View>
          </View>
        </View>

        {/* Preferences Section */}
        <View className="mb-5">
          <Text className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2 ml-1">
            Preferences
          </Text>

          <View className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
            <TouchableOpacity
              className="flex-row items-center p-3.5"
              activeOpacity={0.7}
            >
              <View className="w-9 h-9 rounded-xl bg-indigo-50 items-center justify-center mr-3">
                <Ionicons name="person-outline" size={18} color="#4F46E5" />
              </View>
              <Text className="flex-1 text-sm font-semibold text-slate-800">
                Edit Profile
              </Text>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>

            <View className="h-[1px] bg-slate-50 ml-16" />

            <TouchableOpacity
              className="flex-row items-center p-3.5"
              activeOpacity={0.7}
            >
              <View className="w-9 h-9 rounded-xl bg-emerald-50 items-center justify-center mr-3">
                <Ionicons
                  name="notifications-outline"
                  size={18}
                  color="#16A34A"
                />
              </View>
              <Text className="flex-1 text-sm font-semibold text-slate-800">
                Notifications
              </Text>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>

            <View className="h-[1px] bg-slate-50 ml-16" />

            <TouchableOpacity
              className="flex-row items-center p-3.5"
              activeOpacity={0.7}
            >
              <View className="w-9 h-9 rounded-xl bg-amber-50 items-center justify-center mr-3">
                <Ionicons
                  name="shield-checkmark-outline"
                  size={18}
                  color="#D97706"
                />
              </View>
              <Text className="flex-1 text-sm font-semibold text-slate-800">
                Security & Privacy
              </Text>
              <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Section */}
        <View className="mb-10">
          <TouchableOpacity
            className="flex-row bg-red-100 py-3.5 rounded-xl items-center justify-center border border-red-200"
            activeOpacity={0.8}
            onPress={handleLogout}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color="#EF4444"
              className="mr-2"
            />
            <Text className="text-red-500 font-bold text-sm">Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}