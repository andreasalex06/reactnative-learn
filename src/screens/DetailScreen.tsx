import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { HomeStackParamList } from "../types/navigation";

type DetailScreenProps = NativeStackScreenProps<HomeStackParamList, "DetailScreen">;

export function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { item } = route.params;
  const techList = item.techStack.split("•").map((tech) => tech.trim());

  return (
    <View className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" translucent={false} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Banner Section */}
        <View className="relative w-full h-60 bg-slate-800">
          <Image source={{ uri: item.imageUrl }} className="w-full h-full resize-cover" />
          <View className="absolute inset-0 bg-slate-950/20" />
        </View>

        {/* Content Body */}
        <View className="px-5 pt-5">
          {/* Tech Stack Chips */}
          <View className="flex-row flex-wrap gap-2 mb-3">
            {techList.map((tech, index) => (
              <View key={index} className="bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                <Text className="text-indigo-600 text-xs font-semibold">{tech}</Text>
              </View>
            ))}
          </View>

          {/* Title */}
          <Text className="text-2xl font-extrabold text-slate-900 tracking-tight mb-5">
            {item.title}
          </Text>

          {/* Metrics Grid */}
          <View className="flex-row gap-3 mb-6">
            <View className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <Ionicons name="code-slash-outline" size={18} color="#6366F1" />
              <Text className="text-[11px] text-slate-500 mt-1.5">Role</Text>
              <Text className="text-xs font-bold text-slate-900 mt-0.5">Full Stack</Text>
            </View>

            <View className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <Ionicons name="checkmark-circle-outline" size={18} color="#10B981" />
              <Text className="text-[11px] text-slate-500 mt-1.5">Status</Text>
              <Text className="text-xs font-bold text-slate-900 mt-0.5">Completed</Text>
            </View>

            <View className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
              <Ionicons name="layers-outline" size={18} color="#F59E0B" />
              <Text className="text-[11px] text-slate-500 mt-1.5">Category</Text>
              <Text className="text-xs font-bold text-slate-900 mt-0.5">Mobile</Text>
            </View>
          </View>

          {/* Overview Section */}
          <View className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <Text className="text-base font-bold text-slate-900 mb-2">Overview</Text>
            <Text className="text-sm text-slate-600 leading-6">{item.description}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View className="px-5 py-3 bg-white border-t border-slate-100">
        <TouchableOpacity
          className="flex-row bg-indigo-600 py-3.5 rounded-xl items-center justify-center shadow-md shadow-indigo-500/20"
          activeOpacity={0.85}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={18} color="#FFFFFF" className="mr-2" />
          <Text className="text-white font-bold text-sm">Back to Projects</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}