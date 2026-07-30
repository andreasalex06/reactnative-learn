import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as SecureStore from "expo-secure-store";
import { api } from "../config/api";

const BASE_URL = "http://192.168.1.12:3000";

export function MainScreen({ navigation }: any) {
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const token = await SecureStore.getItemAsync("userToken");
      const response = await api.get("/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts(response.data.data);
    } catch (error: any) {
      console.log("Fetch Error: ", error);
      Alert.alert(
        "Access Denied",
        error.response?.data?.message || "Failed to get data",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchProducts();
    setIsRefreshing(false);
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  // 🎨 KOMPONEN HERO BANNER & HEADER LIST
  const renderHeader = () => (
    <View className="mb-6">
      {/* 1. Header Top Bar */}
      <View className="flex-row justify-between items-center mb-4">
        <View>
          <Text className="text-xl font-black text-slate-900">
            Dev Store Market
          </Text>
        </View>
        <TouchableOpacity className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center border border-indigo-100">
          <Ionicons name="cart-outline" size={22} color="#4F46E5" />
        </TouchableOpacity>
      </View>

      {/* 2. Hero Banner Promo (Tinggi & Ukuran Tetap Presisi) */}
      <View className="w-full bg-indigo-600 rounded-3xl p-5 relative overflow-hidden shadow-lg shadow-indigo-500/30">
        {/* Background Ornamen & Icon Transparan */}
        <View className="absolute -top-10 -right-10 w-36 h-36 bg-white/10 rounded-full blur-xl" />
        <View className="absolute -bottom-10 -left-10 w-32 h-32 bg-indigo-400/20 rounded-full blur-xl" />
        <View className="absolute right-3 bottom-2 opacity-90 z-0">
          <Ionicons
            name="bag-handle"
            size={110}
            color="rgba(255,255,255,0.2)"
          />
        </View>

        {/* Badge Promo */}
        <View className="bg-white/20 self-start px-2.5 py-1 rounded-full mb-2 border border-white/20 z-10">
          <Text className="text-white text-[10px] font-bold tracking-widest uppercase">
            Promo Spesial
          </Text>
        </View>

        {/* Text Judul & Deskripsi */}
        <View className="w-2/3 z-10">
          <Text className="text-white text-2xl font-black leading-tight mb-1">
            Diskon Hingga 50%
          </Text>
          <Text className="text-indigo-100 text-xs mb-4">
            Dapatkan gadget & produk tech impianmu dengan harga terbaik hari
            ini!
          </Text>
        </View>

        {/* 🔑 BARIS BOTTOM BANNER (Tombol Ditempatkan di Kanan) */}
        <View className="flex-row justify-end items-center z-10">
          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-white px-4 py-2.5 rounded-xl shadow-sm"
          >
            <Text className="text-indigo-600 font-extrabold text-xs">
              Belanja Sekarang
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Judul Section Produk */}
      <View className="flex-row justify-between items-center mt-6 mb-2">
        <Text className="text-lg font-bold text-slate-900">Store Products</Text>
        <Text className="text-xs font-bold text-indigo-600">
          Lihat Semua ({products.length})
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#F9FAFB] px-4 pt-2">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}

        ListHeaderComponent={renderHeader}

        renderItem={({ item }) => {
          const imageUrl = item.image
            ? `${BASE_URL}/uploads/${item.image}`
            : null;

          return (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate("Detail", { item })}
              className="bg-white p-4 rounded-2xl mb-3.5 shadow-sm border border-slate-100 flex-row items-center"
            >
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  className="w-20 h-20 rounded-xl mr-3.5 bg-slate-100"
                  resizeMode="cover"
                />
              ) : (
                <View className="w-20 h-20 rounded-xl mr-3.5 bg-slate-100 items-center justify-center">
                  <Ionicons name="image-outline" size={24} color="#94A3B8" />
                </View>
              )}

              <View className="flex-1">
                <Text
                  className="text-base font-bold text-slate-800 mb-1"
                  numberOfLines={1}
                >
                  {item.name}
                </Text>
                <Text className="text-emerald-600 font-extrabold text-sm mb-1">
                  Rp {Number(item.price).toLocaleString("id-ID")}
                </Text>
                <Text className="text-slate-400 text-xs" numberOfLines={2}>
                  {item.description}
                </Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}
