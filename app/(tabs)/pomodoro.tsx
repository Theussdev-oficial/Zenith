import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { Play, Pause, RotateLeft } from "iconsax-react-native";
import Animated, { FadeInDown, FadeIn } from "react-native-reanimated";

interface PomodoroSession {
  id: string;
  date: string;
  duration: number;
  completed: boolean;
}

export default function PomodoroScreen() {
  const [time, setTime] = useState(1500); // 25 minutos
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState<PomodoroSession[]>([
    { id: "1", date: "Hoje", duration: 25, completed: true },
    { id: "2", date: "Ontem", duration: 50, completed: true },
  ]);

  useEffect(() => {
    let interval: any;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            // Adicionar sessão concluída
            const newSession: PomodoroSession = {
              id: Date.now().toString(),
              date: "Hoje",
              duration: 25,
              completed: true,
            };
            setSessions([newSession, ...sessions]);
            return 1500;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, time, sessions]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const handleReset = () => {
    setTime(1500);
    setIsRunning(false);
  };

  const totalMinutes = sessions.reduce((acc, s) => acc + s.duration, 0);

  return (
    <ScreenContainer className="flex-1 bg-zenith-bg">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}>
        <Animated.View entering={FadeInDown.delay(100)} className="px-6 pt-12 pb-8">
          <Text className="text-zenith-secondary uppercase tracking-widest text-xs font-inter mb-2">Pomodoro</Text>
          <Text className="text-white text-4xl font-archivo leading-tight">Foque no{"\n"}trabalho.</Text>
        </Animated.View>

        <View className="px-6 gap-8">
          {/* Timer */}
          <Animated.View entering={FadeIn.delay(200)} className="items-center gap-6">
            <View className="w-64 h-64 rounded-full bg-zenith-surface border-4 border-zenith-border items-center justify-center">
              <Text className="text-white text-6xl font-mono font-bold">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </Text>
            </View>

            {/* Controls */}
            <View className="flex-row gap-4">
              <TouchableOpacity
                onPress={() => setIsRunning(!isRunning)}
                className="w-16 h-16 rounded-full bg-white items-center justify-center"
              >
                {isRunning ? (
                  <Pause size={24} color="#050505" />
                ) : (
                  <Play size={24} color="#050505" />
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleReset}
                className="w-16 h-16 rounded-full bg-zenith-surface border border-zenith-border items-center justify-center"
              >
                <RotateLeft size={24} color="#E0E0E0" />
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Stats */}
          <View className="gap-4">
            <View className="bg-zenith-surface rounded-2xl p-4 border border-zenith-border">
              <Text className="text-zenith-secondary text-xs font-inter mb-1">Total de Minutos</Text>
              <Text className="text-white text-3xl font-archivo font-bold">{totalMinutes} min</Text>
            </View>

            <View className="bg-zenith-surface rounded-2xl p-4 border border-zenith-border">
              <Text className="text-zenith-secondary text-xs font-inter mb-1">Sessões Completas</Text>
              <Text className="text-white text-3xl font-archivo font-bold">{sessions.filter(s => s.completed).length}</Text>
            </View>
          </View>

          {/* Sessions List */}
          <View className="gap-2">
            <Text className="text-zenith-secondary text-xs font-inter uppercase tracking-widest">Histórico</Text>
            {sessions.map((session) => (
              <Animated.View
                key={session.id}
                entering={FadeInDown.delay(300)}
                className="bg-zenith-surface rounded-xl p-3 border border-zenith-border flex-row justify-between items-center"
              >
                <View>
                  <Text className="text-white font-inter font-semibold">{session.date}</Text>
                  <Text className="text-zenith-secondary text-sm font-inter">{session.duration} minutos</Text>
                </View>
                <View className="w-3 h-3 rounded-full bg-green-500" />
              </Animated.View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
