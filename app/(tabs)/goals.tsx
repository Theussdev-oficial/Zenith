import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useGoals } from "@/hooks/use-goals";
import { AddGoalModal } from "@/components/add-goal-modal";
import { useState } from "react";

export default function GoalsScreen() {
  const colors = useColors();
  const { goals, addGoal, deleteGoal, updateProgress } = useGoals();
  const [modalVisible, setModalVisible] = useState(false);

  const handleAddGoal = (title: string, category: string, targetDate: string) => {
    addGoal({
      title,
      category: (category.toLowerCase() as any) || "personal",
      targetDate,
      progress: 0,
      status: "active",
      milestones: [],
      description: "",
    });
  };

  const activeGoals = goals.filter((g) => g.status === "active");
  const completedGoals = goals.filter((g) => g.status === "completed");

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="mb-6">
          <Text className="text-4xl font-bold text-foreground">Metas</Text>
          <Text className="text-base text-muted mt-1">Acompanhe seus objetivos</Text>
        </View>

        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="rounded-lg p-4 mb-6 active:opacity-80"
          style={{ backgroundColor: colors.foreground }}
        >
          <Text style={{ color: colors.background }} className="font-semibold text-center">
            + Nova Meta
          </Text>
        </TouchableOpacity>

        {goals.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma meta criada</Text>
            <Text className="text-sm text-muted text-center mt-2">Defina suas metas e acompanhe o progresso!</Text>
          </View>
        ) : (
          <View className="gap-2">
            {activeGoals.map((goal) => (
              <View
                key={goal.id}
                className="bg-surface rounded-lg p-4 border border-border"
              >
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{goal.title}</Text>
                    <Text className="text-xs text-muted mt-1">{goal.category}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteGoal(goal.id)}
                    className="w-6 h-6 items-center justify-center"
                  >
                    <Text className="text-lg text-muted">✕</Text>
                  </TouchableOpacity>
                </View>

                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-2xl font-bold text-foreground">{goal.progress}%</Text>
                  <View className="flex-row gap-1">
                    <TouchableOpacity
                      onPress={() => updateProgress(goal.id, goal.progress - 10)}
                      className="px-2 py-1 rounded border"
                      style={{ borderColor: colors.border }}
                    >
                      <Text className="text-xs text-foreground">-</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => updateProgress(goal.id, goal.progress + 10)}
                      className="px-2 py-1 rounded border"
                      style={{ borderColor: colors.border }}
                    >
                      <Text className="text-xs text-foreground">+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View className="bg-border rounded-full h-2 overflow-hidden">
                  <View
                    className="bg-foreground h-full"
                    style={{ width: `${goal.progress}%` }}
                  />
                </View>

                <Text className="text-xs text-muted mt-2">Até {goal.targetDate}</Text>
              </View>
            ))}

            {completedGoals.length > 0 && (
              <View className="mt-6">
                <Text className="text-sm font-semibold text-muted mb-3">
                  Concluídas ({completedGoals.length})
                </Text>
                {completedGoals.map((goal) => (
                  <View
                    key={goal.id}
                    className="bg-surface rounded-lg p-4 border border-border mb-2 flex-row items-start justify-between"
                  >
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground line-through">{goal.title}</Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => deleteGoal(goal.id)}
                      className="w-6 h-6 items-center justify-center"
                    >
                      <Text className="text-lg text-muted">✕</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <AddGoalModal visible={modalVisible} onClose={() => setModalVisible(false)} onAdd={handleAddGoal} />
    </ScreenContainer>
  );
}
