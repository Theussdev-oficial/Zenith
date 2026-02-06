import { Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppContext } from "@/lib/app-context";
import { GoalCard } from "@/components/goal-card";

export default function GoalsScreen() {
  const { state } = useAppContext();
  const goals = state.goals;

  const activeGoals = goals.filter((g) => g.status === "active");
  const completedGoals = goals.filter((g) => g.status === "completed");

  return (
    <ScreenContainer className="p-4">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground mb-2">Minhas Metas</Text>
        <Text className="text-base text-muted">Acompanhe seus objetivos</Text>
      </View>

      <TouchableOpacity className="bg-primary rounded-lg p-4 mb-6 active:opacity-80">
        <Text className="text-background font-semibold text-center">+ Adicionar Meta</Text>
      </TouchableOpacity>

      {goals.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted text-center">Nenhuma meta criada ainda</Text>
          <Text className="text-sm text-muted text-center mt-2">Defina suas metas e acompanhe o progresso!</Text>
        </View>
      ) : (
        <FlatList
          data={activeGoals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <GoalCard goal={item} />}
          scrollEnabled={false}
          ListFooterComponent={
            completedGoals.length > 0 ? (
              <View className="mt-6">
                <Text className="text-sm font-semibold text-muted mb-3">
                  Concluídas ({completedGoals.length})
                </Text>
                <FlatList
                  data={completedGoals}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => <GoalCard goal={item} />}
                  scrollEnabled={false}
                />
              </View>
            ) : null
          }
        />
      )}
    </ScreenContainer>
  );
}
