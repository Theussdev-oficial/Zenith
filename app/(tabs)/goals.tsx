import { Text, View, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppContext } from "@/lib/app-context";
import { useColors } from "@/hooks/use-colors";

export default function GoalsScreen() {
  const colors = useColors();
  const { state } = useAppContext();
  const goals = state.goals;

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
              <TouchableOpacity
                key={goal.id}
                className="bg-surface rounded-lg p-4 border border-border active:opacity-70"
              >
                <View className="flex-row items-start justify-between mb-2">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{goal.title}</Text>
                    <Text className="text-xs text-muted mt-1">{goal.category}</Text>
                  </View>
                  <Text className="text-2xl font-bold text-foreground">{goal.progress}%</Text>
                </View>

                <View className="bg-border rounded-full h-2 overflow-hidden mb-2">
                  <View
                    className="bg-foreground h-full"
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
            ))}

            {completedGoals.length > 0 && (
              <View className="mt-6">
                <Text className="text-sm font-semibold text-muted mb-3">
                  Concluídas ({completedGoals.length})
                </Text>
                {completedGoals.map((goal) => (
                  <TouchableOpacity
                    key={goal.id}
                    className="bg-surface rounded-lg p-4 border border-border active:opacity-70 mb-2"
                  >
                    <View className="flex-row items-start justify-between">
                      <View className="flex-1">
                        <Text className="text-base font-semibold text-foreground line-through">{goal.title}</Text>
                      </View>
                      <Text className="text-2xl font-bold text-foreground">100%</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
