import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useHabits } from "@/hooks/use-habits";
import { AddHabitModal } from "@/components/add-habit-modal";
import { useState } from "react";

export default function HabitsScreen() {
  const colors = useColors();
  const { habits, addHabit, deleteHabit } = useHabits();
  const [modalVisible, setModalVisible] = useState(false);
  const [completedToday, setCompletedToday] = useState<Set<string>>(new Set());

  const handleAddHabit = (title: string, description: string, category: string, frequency: string) => {
    addHabit({
      title,
      description,
      category,
      frequency: frequency as "daily" | "weekly" | "monthly",
      color: "#000000",
      icon: "🎯",
      startDate: Date.now(),
      isActive: true,
    });
  };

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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Hábitos</Text>
          <Text className="text-base text-muted mt-1">Acompanhe seu progresso</Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Novo Hábito
          </Text>
        </TouchableOpacity>

        {habits.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhum hábito criado</Text>
            <Text className="text-sm text-muted text-center mt-2">Comece adicionando seu primeiro!</Text>
          </View>
        ) : (
          <View className="gap-2">
            {habits.map((habit) => (
              <View
                key={habit.id}
                className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between"
              >
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{habit.title}</Text>
                  <Text className="text-xs text-muted mt-1">{habit.category}</Text>
                </View>

                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleCheckIn(habit.id)}
                    className="w-12 h-12 rounded-lg border-2 items-center justify-center"
                    style={{
                      borderColor: colors.border,
                      backgroundColor: completedToday.has(habit.id) ? colors.foreground : "transparent",
                    }}
                  >
                    <Text
                      className="text-xl font-bold"
                      style={{ color: completedToday.has(habit.id) ? colors.background : colors.muted }}
                    >
                      {completedToday.has(habit.id) ? "✓" : "○"}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => deleteHabit(habit.id)}
                    className="w-12 h-12 rounded-lg border border-border items-center justify-center"
                  >
                    <Text className="text-lg text-muted">✕</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <AddHabitModal visible={modalVisible} onClose={() => setModalVisible(false)} onAdd={handleAddHabit} />
    </ScreenContainer>
  );
}
