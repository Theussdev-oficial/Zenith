import React from "react";
import { View, Text, ScrollView } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumCard } from "@/components/premium-card";
import { useColors } from "@/hooks/use-colors";

export default function HomeScreen() {
  const colors = useColors();

  return (
    <ScreenContainer className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-xs text-muted uppercase tracking-widest">Quinta, 12 Fev</Text>
          <Text className="text-4xl font-black text-foreground mt-2">Foco no{"\n"}Progresso.</Text>
        </Animated.View>

        {/* Bento Grid */}
        <View className="px-6 gap-4 pb-8">
          {/* Total Balance - Large Card */}
          <PremiumCard animated delay={150}>
            <Text className="text-xs text-muted uppercase tracking-widest mb-3">Saldo Total</Text>
            <Text className="text-3xl font-mono font-bold text-foreground">R$ 14.250,00</Text>
            
            {/* Chart Placeholder */}
            <View className="flex-row items-flex-end gap-2 mt-4 h-20">
              {[40, 60, 35, 90, 75, 50, 85].map((height, i) => (
                <View
                  key={i}
                  className={`flex-1 rounded-sm ${i === 4 ? "bg-primary" : "bg-border"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </View>
          </PremiumCard>

          {/* Row 1: Habits + Focus */}
          <View className="flex-row gap-4">
            <View className="flex-1">
              <PremiumCard animated delay={200}>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Hábitos</Text>
                <Text className="text-2xl font-mono font-bold text-foreground">85%</Text>
                <Text className="text-xs text-muted mt-2">+12% que ontem</Text>
              </PremiumCard>
            </View>

            <View className="flex-1">
              <PremiumCard animated delay={250}>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Focus</Text>
                <View className="flex-row items-center justify-between">
                  <Text className="text-2xl font-mono font-bold text-foreground">25:00</Text>
                  <View
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: colors.error,
                      shadowColor: colors.error,
                      shadowOpacity: 0.8,
                      shadowRadius: 5,
                    }}
                  />
                </View>
              </PremiumCard>
            </View>
          </View>

          {/* Goal Progress - Large Card */}
          <PremiumCard animated delay={300}>
            <Text className="text-xs text-muted uppercase tracking-widest mb-3">Meta: Viagem Japão</Text>
            
            {/* Progress Bar */}
            <View className="w-full h-1 rounded-full overflow-hidden mb-3" style={{ backgroundColor: colors.border }}>
              <View className="h-full w-2/3" style={{ backgroundColor: colors.foreground }} />
            </View>

            <View className="flex-row justify-between">
              <Text className="text-xs text-foreground">65% completo</Text>
              <Text className="text-xs text-muted">R$ 8.500 / 12k</Text>
            </View>
          </PremiumCard>

          {/* Quick Stats */}
          <View className="flex-row gap-4">
            <View className="flex-1">
              <PremiumCard animated delay={350}>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Tarefas</Text>
                <Text className="text-2xl font-mono font-bold text-foreground">12</Text>
                <Text className="text-xs text-muted mt-2">Hoje</Text>
              </PremiumCard>
            </View>

            <View className="flex-1">
              <PremiumCard animated delay={400}>
                <Text className="text-xs text-muted uppercase tracking-widest mb-2">Notas</Text>
                <Text className="text-2xl font-mono font-bold text-foreground">8</Text>
                <Text className="text-xs text-muted mt-2">Criadas</Text>
              </PremiumCard>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
