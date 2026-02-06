import { View, Text, TouchableOpacity } from "react-native";
import { Goal } from "@/shared/types";

interface GoalCardProps {
  goal: Goal;
  onPress?: () => void;
}

export function GoalCard({ goal, onPress }: GoalCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-surface rounded-lg p-4 mb-3 active:opacity-70"
    >
      <View className="flex-row items-start justify-between mb-2">
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">{goal.title}</Text>
          <Text className="text-sm text-muted mt-1">
            {goal.category === "health" && "🏃 Saúde"}
            {goal.category === "finance" && "💰 Financeiro"}
            {goal.category === "career" && "💼 Carreira"}
            {goal.category === "personal" && "🎯 Pessoal"}
            {goal.category === "wellness" && "🧘 Bem-estar"}
            {goal.category === "education" && "📚 Educação"}
          </Text>
        </View>
        <Text className="text-2xl font-bold text-primary">{goal.progress}%</Text>
      </View>

      {/* Progress Bar */}
      <View className="bg-border rounded-full h-2 overflow-hidden mb-2">
        <View
          className="bg-primary h-full"
          style={{ width: `${goal.progress}%` }}
        />
      </View>

      <View className="flex-row justify-between">
        <Text className="text-xs text-muted">
          {goal.milestones.filter((m) => m.completed).length}/{goal.milestones.length} marcos
        </Text>
        <Text className="text-xs text-muted">Até {goal.targetDate}</Text>
      </View>
    </TouchableOpacity>
  );
}
