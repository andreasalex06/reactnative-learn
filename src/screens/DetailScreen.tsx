import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BASE_URL = "http://192.168.1.12:3000";

export function DetailScreen({ route, navigation }: any) {
  const { item } = route.params || {};

  if (!item) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-gray-500">Data produk tidak ditemukan.</Text>
      </View>
    );
  }

  // 🔑 Gabungkan URL Gambar
  const imageUrl = item.image ? `${BASE_URL}/uploads/${item.image}` : null;

  return (
    <SafeAreaView className="flex-1 bg-white" edges={["bottom"]}>
      <ScrollView showsVerticalScrollIndicator={false} className="p-5">
        {/* Render Gambar Full */}
        {imageUrl && (
          <Image
            source={{ uri: imageUrl }}
            className="w-full h-64 rounded-2xl mb-5 bg-gray-100"
            resizeMode="cover"
          />
        )}

        {/* Nama Produk */}
        <Text className="text-2xl font-bold text-slate-900 mb-2">
          {item.name}
        </Text>

        {/* Harga & Stok */}
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-emerald-600">
            Rp {Number(item.price).toLocaleString("id-ID")}
          </Text>
          <Text className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full">
            Stok: {item.stock}
          </Text>
        </View>

        <View className="h-[1px] bg-slate-100 my-4" />

        {/* Deskripsi */}
        <Text className="text-sm font-bold text-slate-700 mb-2">
          Deskripsi Produk
        </Text>
        <Text className="text-sm text-slate-500 leading-relaxed mb-6">
          {item.description || "Tidak ada deskripsi."}
        </Text>

        {/* Info Author/Penjual (Dari objek "author" di JSON) */}
        {item.author && (
          <View className="bg-slate-50 p-4 rounded-xl border border-slate-100 mb-6">
            <Text className="text-xs text-slate-400 font-bold uppercase mb-1">
              Penjual
            </Text>
            <Text className="text-sm font-bold text-slate-800">
              {item.author.name}
            </Text>
            <Text className="text-xs text-slate-500">{item.author.email}</Text>
          </View>
        )}
      </ScrollView>

      {/* Button Kembali */}
      <View className="p-4 border-t border-slate-100 bg-white">
        <TouchableOpacity
          className="bg-indigo-600 p-4 rounded-xl items-center"
          activeOpacity={0.8}
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white font-bold text-base">Kembali</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}