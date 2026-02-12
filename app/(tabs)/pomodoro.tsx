import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { usePomodoro } from "@/hooks/use-api";
import { useColors } from "@/hooks/use-colors";

export default function PomodoroScreen() {
  const colors = useColors();
  const { sessions, isLoading, create } = usePomodoro();
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (!isBreak) {
        // Save session
        create({
          duration: 25,
          completed: true,
          date: new Date().toISOString(),
        });
      }
      // Toggle break/work
      setIsBreak(!isBreak);
      setTimeLeft(isBreak ? 25 * 60 : 5 * 60);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isBreak, create]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalSessions = sessions.length;

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(isBreak ? 5 * 60 : 25 * 60);
  };

  return (
    <ScreenContainer className="flex-1 bg-background">
      <View className="flex-1 justify-center items-center px-4 gap-8">
        {/* Timer Display */}
        <View className="items-center gap-4">
          <Text className="text-6xl font-bold text-foreground">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </Text>
          <Text className="text-lg text-muted">
            {isBreak ? "Pausa" : "Trabalho"}
          </Text>
        </View>

        {/* Controls */}
        <View className="flex-row gap-4">
          <TouchableOpacity
            onPress={() => setIsRunning(!isRunning)}
            className="px-8 py-4 bg-primary rounded-lg"
          >
            <Text className="text-lg font-semibold text-background">
              {isRunning ? "Pausar" : "Iniciar"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleReset}
            className="px-8 py-4 bg-surface border border-border rounded-lg"
          >
            <Text className="text-lg font-semibold text-foreground">Resetar</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="w-full bg-surface rounded-lg p-6 border border-border">
          <Text className="text-lg font-semibold text-foreground mb-4">Estatísticas</Text>
          <View className="gap-3">
            <View className="flex-row justify-between">
              <Text className="text-muted">Sessões Concluídas</Text>
              <Text className="text-foreground font-semibold">{totalSessions}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-muted">Tempo Total</Text>
              <Text className="text-foreground font-semibold">
                {totalSessions * 25} minutos
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}
