import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useRouter } from "expo-router";
import { usePomodoro } from "@/hooks/use-pomodoro";
import { useState, useEffect } from "react";

export default function ProductivityScreen() {
  const colors = useColors();
  const router = useRouter();
  const { timeLeft, isRunning, isBreak, startTimer, pauseTimer, resetTimer, skipSession, sessions } = usePomodoro();
  const [displayTime, setDisplayTime] = useState("25:00");

  useEffect(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    setDisplayTime(`${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`);
  }, [timeLeft]);

  const todaySessions = sessions.filter((s) => s.date === new Date().toISOString().split("T")[0]);
  const totalMinutestoday = todaySessions.reduce((acc, s) => acc + s.duration, 0);

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-4xl font-bold text-foreground">Produtividade</Text>
            <Text className="text-base text-muted mt-1">Sistema Pomodoro</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-lg"
            style={{ backgroundColor: colors.surface }}
          >
            <Text className="text-lg text-foreground">←</Text>
          </TouchableOpacity>
        </View>

        {/* Timer Principal */}
        <View className="bg-surface rounded-lg p-8 border border-border mb-6 items-center">
          <Text className="text-sm font-semibold text-muted mb-2">
            {isBreak ? "⏸️ PAUSA" : "⏱️ TRABALHO"}
          </Text>
          <Text className="text-7xl font-bold text-foreground mb-6" style={{ fontVariant: ["tabular-nums"] }}>
            {displayTime}
          </Text>

          {/* Botões de Controle */}
          <View className="flex-row gap-3 mb-4">
            <TouchableOpacity
              onPress={isRunning ? pauseTimer : startTimer}
              className="flex-1 rounded-lg p-4 active:opacity-80"
              style={{ backgroundColor: colors.foreground }}
            >
              <Text style={{ color: colors.background }} className="font-semibold text-center">
                {isRunning ? "⏸ Pausar" : "▶ Iniciar"}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={resetTimer}
              className="flex-1 rounded-lg p-4 border active:opacity-80"
              style={{ borderColor: colors.border }}
            >
              <Text className="text-foreground font-semibold text-center">↻ Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={skipSession}
              className="flex-1 rounded-lg p-4 border active:opacity-80"
              style={{ borderColor: colors.border }}
            >
              <Text className="text-foreground font-semibold text-center">⏭ Pular</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Estatísticas do Dia */}
        <View className="bg-surface rounded-lg p-4 border border-border mb-6">
          <Text className="text-base font-semibold text-foreground mb-3">Hoje</Text>
          <View className="gap-2">
            <View className="flex-row justify-between">
              <Text className="text-sm text-muted">Sessões Completadas</Text>
              <Text className="text-sm font-semibold text-foreground">{todaySessions.length}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm text-muted">Tempo Total</Text>
              <Text className="text-sm font-semibold text-foreground">{totalMinutestoday} min</Text>
            </View>
          </View>
        </View>

        {/* Histórico */}
        {sessions.length > 0 && (
          <View>
            <Text className="text-base font-semibold text-foreground mb-3">Histórico</Text>
            <View className="gap-2">
              {sessions.slice(-10).reverse().map((session) => (
                <View
                  key={session.id}
                  className="bg-surface rounded-lg p-3 border border-border flex-row justify-between items-center"
                >
                  <View>
                    <Text className="text-sm font-semibold text-foreground">
                      {session.duration === 25 ? "🍅" : "☕"} {session.duration} min
                    </Text>
                    <Text className="text-xs text-muted mt-1">{session.date}</Text>
                  </View>
                  <Text className="text-lg">✓</Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
