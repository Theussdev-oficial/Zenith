import React from "react";
import { View, Text, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function BudgetsScreen() {
  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Orçamentos</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Planeje seu orçamento.</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
