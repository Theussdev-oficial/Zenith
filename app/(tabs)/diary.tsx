import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function DiaryScreen() {
  const [entries, setEntries] = useState([]);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Diário</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Registre seus{"\n"}momentos.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Entrada</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
