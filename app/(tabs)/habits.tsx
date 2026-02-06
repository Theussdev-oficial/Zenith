import { Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useAppContext } from "@/lib/app-context";
import { HabitCard } from "@/components/habit-card";
import { useState } from "react";

export default function HabitsScreen() {
  const colors = useColors();
  const { state } = useAppContext();
  const [completedToday, setCompletedToday] = useState<Set<string>>(new Set());

  const habits = state.habits;

  const handleCheckIn = (habitId: string) => {
    const newCompleted = new Set(completedToday);
    if (newCompleted.has(habitId)) {
      newCompleted.delete(habitId);
    } else {
      newCompleted.add(habitId);
    }
    setCompletedToday(newCompleted);
  };

  return (
    <ScreenContainer className="p-4">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground mb-2">Meus Hábitos</Text>
        <Text className="text-base text-muted">Acompanhe seu progresso diário</Text>
      </View>

      <TouchableOpacity className="bg-primary rounded-lg p-4 mb-6 active:opacity-80">
        <Text className="text-background font-semibold text-center">+ Adicionar Hábito</Text>
      </TouchableOpacity>

      {habits.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted text-center">Nenhum hábito criado ainda</Text>
          <Text className="text-sm text-muted text-center mt-2">Comece criando seu primeiro hábito!</Text>
        </View>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              streak={0}
              isCompleted={completedToday.has(item.id)}
              onCheckIn={() => handleCheckIn(item.id)}
            />
          )}
          scrollEnabled={false}
        />
      )}
    </ScreenContainer>
  );
}
