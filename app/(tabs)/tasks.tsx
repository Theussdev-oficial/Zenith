import { Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useAppContext } from "@/lib/app-context";
import { TaskCard } from "@/components/task-card";

export default function TasksScreen() {
  const { state } = useAppContext();
  const tasks = state.tasks;

  const todayTasks = tasks.filter((t) => t.status !== "completed");
  const completedTasks = tasks.filter((t) => t.status === "completed");

  return (
    <ScreenContainer className="p-4">
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground mb-2">Minhas Tarefas</Text>
        <Text className="text-base text-muted">Organize suas atividades</Text>
      </View>

      <TouchableOpacity className="bg-primary rounded-lg p-4 mb-6 active:opacity-80">
        <Text className="text-background font-semibold text-center">+ Adicionar Tarefa</Text>
      </TouchableOpacity>

      {tasks.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <Text className="text-muted text-center">Nenhuma tarefa criada ainda</Text>
          <Text className="text-sm text-muted text-center mt-2">Comece adicionando suas tarefas!</Text>
        </View>
      ) : (
        <FlatList
          data={todayTasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <TaskCard task={item} />}
          scrollEnabled={false}
          ListFooterComponent={
            completedTasks.length > 0 ? (
              <View className="mt-6">
                <Text className="text-sm font-semibold text-muted mb-3">
                  Concluídas ({completedTasks.length})
                </Text>
                <FlatList
                  data={completedTasks}
                  keyExtractor={(item) => item.id}
                  renderItem={({ item }) => <TaskCard task={item} />}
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
