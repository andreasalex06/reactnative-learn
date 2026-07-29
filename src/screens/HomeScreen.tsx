import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { HomeStackParamList, ProjectItem } from "../types/navigation";

const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "1",
    title: "Mobile Banking App",
    techStack: "React Native • TypeScript • Redux",
    description: "Aplikasi keuangan modern dengan fitur transfer, QRIS, dan analitik pengeluaran harian.",
    imageUrl: "https://i.pinimg.com/vwebp/736x/a4/8a/eb/a48aebe48f7089634560c657ed8c79ef.webp",
  },
  {
    id: "2",
    title: "E-Commerce Dashboard",
    techStack: "React.js • Express.js • Node.js",
    description: "Dashboard admin untuk mengelola stok barang, transaksi pelanggan, dan laporan penjualan.",
    imageUrl: "https://i.pinimg.com/1200x/d9/8e/91/d98e912482b25befe9c7848e712c709b.jpg",
  },
  {
    id: "3",
    title: "Food Delivery UI Kit",
    techStack: "React Native • Expo • Flexbox",
    description: "Slicing tampilan aplikasi pemesanan makanan dengan animasi dan tema dark mode.",
    imageUrl: "https://i.pinimg.com/vwebp/1200x/91/2d/d8/912dd806781c60ea9e7ca2020ecff477.webp",
  },
  {
    id: "4",
    title: "Crypto Wallet App",
    techStack: "React Native • Web3 • Node.js",
    description: "Aplikasi dompet kripto interaktif dengan grafik harga real-time.",
    imageUrl: "https://i.pinimg.com/vwebp/736x/a4/8a/eb/a48aebe48f7089634560c657ed8c79ef.webp",
  },
];

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, "HomeScreen">;

export function MainScreen({ navigation }: HomeScreenProps) {
  const renderProjectCard = ({ item }: { item: ProjectItem }) => (
    <TouchableOpacity
      className="flex-row bg-white rounded-2xl p-3 mt-3 shadow-sm border border-slate-100"
      activeOpacity={0.7}
      onPress={() => navigation.navigate("DetailScreen", { item })}
    >
      <Image source={{ uri: item.imageUrl }} className="w-20 h-20 rounded-xl" />
      <View className="flex-1 ml-3 justify-center">
        <Text className="text-sm font-bold text-slate-900">{item.title}</Text>
        <Text className="text-[11px] text-indigo-600 font-semibold my-0.5">
          {item.techStack}
        </Text>
        <Text className="text-xs text-slate-500" numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderProfileHeader = () => (
    <View className="items-center pt-4 pb-2 w-full">
      <View className="w-full h-52 bg-indigo-950 rounded-2xl p-5 justify-between mb-5 shadow-lg shadow-indigo-500/30 border border-indigo-800">
        <View className="flex-row justify-between items-center">
          <Text className="text-indigo-200 text-xs font-extrabold tracking-widest">
            DEV PASSPORT
          </Text>
          <Ionicons
            name="wifi-outline"
            size={22}
            color="#A5B4FC"
            style={{ transform: [{ rotate: "90deg" }] }}
          />
        </View>

        <View className="flex-row justify-between items-center my-1">
          <View className="w-10 h-8 bg-yellow-400 rounded-md justify-center px-1 border border-yellow-500">
            <View className="h-[1px] bg-yellow-600 w-full" />
          </View>
          <Image
            source={{
              uri: "https://instagram.fcgk4-5.fna.fbcdn.net/v/t51.82787-19/655155215_18125208265570291_3506449532499162179_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fcgk4-5.fna.fbcdn.net&_nc_cat=107&_nc_oc=Q6cZ2gHCgPh5q0QCCoYmGbYCUWFxj5bnM-kA71iQHfi1L407ZpIbYvnfWOG3ul4yXGebo6xr70Gwo1VnWKrPy5mNFfGY&_nc_ohc=Qq2xiPbHVAEQ7kNvwEiV_e3&_nc_gid=9uQ0nACyf8h9l0qmEFgNKQ&edm=AP4sbd4BAAAA&ccb=7-5&oh=00_AQAP48id4tGAK1__io_D7AoQ2Ltk6werovo6KCYChBZESQ&oe=6A6D3D55&_nc_sid=7a9f4b",
            }}
            className="w-16 h-16 rounded-3xl border-2 border-indigo-400"
          />
        </View>

        <Text className="text-slate-50 text-[17px] font-bold tracking-[3px] my-1">
          089 9999 9367
        </Text>

        <View className="flex-row justify-between items-end">
          <View>
            <Text className="text-slate-400 text-[9px] font-bold tracking-wider mb-0.5">
              CARD HOLDER
            </Text>
            <Text className="text-white text-xs font-extrabold tracking-wider">
              ANDRE JAVASCRIPT
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-slate-400 text-[9px] font-bold tracking-wider mb-0.5">
              ROLE / STACK
            </Text>
            <Text className="text-indigo-400 text-xs font-bold">
              FULL STACK DEV
            </Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="flex-row w-full gap-3 mb-5">
        <TouchableOpacity
          className="flex-1 flex-row bg-indigo-600 py-3 rounded-xl items-center justify-center shadow-sm"
          activeOpacity={0.8}
        >
          <Ionicons name="briefcase-outline" size={16} color="#FFFFFF" className="mr-1.5" />
          <Text className="text-white font-bold text-sm">Hire Me</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="flex-1 flex-row bg-indigo-50 py-3 rounded-xl items-center justify-center border border-indigo-100"
          activeOpacity={0.8}
        >
          <Ionicons name="chatbubble-ellipses-outline" size={16} color="#4F46E5" className="mr-1.5" />
          <Text className="text-indigo-600 font-bold text-sm">Contact</Text>
        </TouchableOpacity>
      </View>

      {/* Section Title */}
      <View className="w-full items-start mt-2">
        <Text className="text-lg font-extrabold text-slate-900">
          Featured Projects
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" translucent={false} />

      <FlatList
        data={PROJECTS_DATA}
        renderItem={renderProjectCard}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderProfileHeader}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}