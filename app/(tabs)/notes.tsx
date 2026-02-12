import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function NotesScreen() {
  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Notas</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Organize suas{"\n"}ideias.</Text>
        </View>
        <View className="px-6 gap-4">
          <TouchableOpacity className="rounded-2xl py-4 items-center border border-zenith-border">
            <Text className="text-white font-inter font-semibold">+ Nova Nota</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
