import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";

export function QRScannerScreen({ navigation }: any) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  // Minta izin kamera saat screen pertama kali dibuka
  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  if (!permission) {
    return <View className="flex-1 bg-black" />;
  }

  // Tampilan jika izin kamera ditolak
  if (!permission.granted) {
    return (
      <View className="flex-1 justify-center items-center p-5 bg-white">
        <Ionicons name="camera-outline" size={64} color="#64748B" />
        <Text className="text-base font-bold text-slate-800 text-center mt-4 mb-2">
          Izin Kamera Diperlukan
        </Text>
        <Text className="text-xs text-slate-500 text-center mb-6">
          Aplikasi membutuhkan akses kamera untuk melakukan pemindaian QR Code.
        </Text>
        <TouchableOpacity
          onPress={requestPermission}
          className="bg-indigo-600 px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-bold text-sm">Izinkan Kamera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Fungsi saat QR Code berhasil terdeteksi
  const handleBarcodeScanned = ({ data }: { data: string }) => {
    setScanned(true);

    Alert.alert("QR Code Terdeteksi!", `Hasil Scan: ${data}`, [
      {
        text: "Scan Lagi",
        onPress: () => setScanned(false),
      },
      {
        text: "OK",
        onPress: () => setScanned(false),
      },
    ]);
  };

  return (
    <View className="flex-1 bg-black">
      {/* Komponen Kamera Expo */}
      <CameraView
        className="absolute inset-0"
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      />

      {/* Overlay Visual Bink / Bounding Box untuk QR */}
      <View className="flex-1 justify-center items-center bg-black/40">
        <View className="w-64 h-64 border-2 border-indigo-500 bg-transparent rounded-3xl justify-center items-center relative">
          {/* Garis Aksen Sudut-sudut Overlay */}
          <View className="w-full h-0.5 bg-indigo-400 absolute top-0" />
        </View>

        <Text className="text-white text-xs font-semibold mt-6 bg-black/60 px-4 py-2 rounded-full">
          Arahkan kamera ke QR Code
        </Text>
      </View>
    </View>
  );
}
