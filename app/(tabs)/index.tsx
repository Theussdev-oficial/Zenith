import React from "react";
import { View, Text, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";

export default function HomeScreen() {
  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        
        {/* Header Editorial */}
        <View className="pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">
            Quinta, 12 Fev
          </Text>
          <Text className="text-white text-4xl font-archivo leading-tight">
            Foco no{"\n"}Progresso.
          </Text>
        </View>

        {/* Bento Grid */}
        <View className="px-6 gap-4">
          
          {/* Card Large: Saldo */}
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-3">
              Saldo Total
            </Text>
            <Text className="text-white text-2xl font-mono font-bold">
              R$ 14.250,00
            </Text>
            
            {/* Gráfico Simulado */}
            <View className="flex-row items-end h-20 mt-4 gap-1">
              {[40, 60, 35, 90, 75, 50, 85].map((h, i) => (
                <View 
                  key={i} 
                  style={{ height: `${h}%` }} 
                  className={`flex-1 rounded-t-lg ${i === 4 ? 'bg-white' : 'bg-white/10'}`} 
                />
              ))}
            </View>
          </View>

          {/* Row 1: Half Cards */}
          <View className="flex-row gap-4">
            {/* Card Half: Hábitos */}
            <View className="flex-1 bg-zenith-surface border border-zenith-border rounded-2xl p-5">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-2">
                Hábitos
              </Text>
              <Text className="text-white text-xl font-mono font-bold">85%</Text>
              <Text className="text-zenith-secondary text-xs mt-2">
                +12% que ontem
              </Text>
            </View>

            {/* Card Half: Pomodoro */}
            <View className="flex-1 bg-zenith-surface border border-zenith-border rounded-2xl p-5 justify-between">
              <Text className="text-zenith-secondary uppercase tracking-widest text-xs">
                Focus
              </Text>
              <View className="flex-row items-center justify-between">
                <Text className="text-white text-xl font-mono font-bold">25:00</Text>
                <View className="w-2 h-2 rounded-full bg-red-500" />
              </View>
            </View>
          </View>

          {/* Card Large: Metas */}
          <View className="w-full bg-zenith-surface border border-zenith-border rounded-3xl p-6">
            <Text className="text-zenith-secondary uppercase tracking-widest text-xs mb-3">
              Meta: Viagem Japão
            </Text>
            <View className="w-full h-1 bg-white/10 rounded-full my-4 overflow-hidden">
              <View style={{ width: '65%' }} className="h-full bg-white" />
            </View>
            <View className="flex-row justify-between">
              <Text className="text-white text-xs">65% completo</Text>
              <Text className="text-zenith-secondary text-xs">R$ 8.500 / 12k</Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
