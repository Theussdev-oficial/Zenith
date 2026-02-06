import { View, Text, TouchableOpacity } from "react-native";
import { Habit } from "@/shared/types";
import { useColors } from "@/hooks/use-colors";

interface HabitCardProps {
  habit: Habit;
  streak: number;
  isCompleted: boolean;
  onPress?: () => void;
  onCheckIn?: () => void;
}

export function HabitCard({
  habit,
  streak,
  isCompleted,
  onPress,
  onCheckIn,
}: HabitCardProps) {
  const colors = useColors();

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-surface rounded-lg p-4 mb-3 flex-row items-center justify-between active:opacity-70"
    >
      <View className="flex-1">
        <Text className="text-base font-semibold text-foreground">{habit.title}</Text>
        <Text className="text-sm text-muted mt-1">
          {habit.frequency === "daily" && "Diariamente"}
          {habit.frequency === "weekly" && "Semanalmente"}
          {habit.frequency === "monthly" && "Mensalmente"}
        </Text>
        <Text className="text-sm font-semibold text-primary mt-2">
          🔥 Sequência: {streak} dias
        </Text>
      </View>

      <TouchableOpacity
        onPress={onCheckIn}
        className={`w-12 h-12 rounded-full items-center justify-center ${
          isCompleted ? "bg-success" : "bg-border"
        }`}
      >
        <Text className={`text-xl font-bold ${isCompleted ? "text-white" : "text-muted"}`}>
          {isCompleted ? "✓" : "○"}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
