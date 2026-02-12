import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Star } from "iconsax-react-native";

export default function MemoriesScreen() {
  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Memórias</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Guarde seus momentos.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Memória</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
