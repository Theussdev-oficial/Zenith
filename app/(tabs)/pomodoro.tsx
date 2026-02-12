import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Play, Pause, RotateLeft } from "iconsax-react-native";

export default function PomodoroScreen() {
  const [time, setTime] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <View className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Pomodoro</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Foque no trabalho.</Text>
        </View>
        <View className="px-6 gap-4 items-center">
          <View className="w-64 h-64 rounded-full bg-zenith-surface border-4 border-zenith-border items-center justify-center">
            <Text className="text-white text-6xl font-mono font-bold">{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</Text>
          </View>
          <View className="flex-row gap-4 mt-8">
            <TouchableOpacity onPress={() => setIsRunning(!isRunning)} className="w-16 h-16 rounded-full bg-zenith-surface border border-zenith-border items-center justify-center">
              {isRunning ? <Pause size={24} color="#E0E0E0" /> : <Play size={24} color="#E0E0E0" />}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setTime(1500); setIsRunning(false); }} className="w-16 h-16 rounded-full bg-zenith-surface border border-zenith-border items-center justify-center">
              <RotateLeft size={24} color="#E0E0E0" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
